import PageTitle, { formatDateTime } from "@/components/admin/PageTitle";
import { BanIpButton, IpBanForm, RevokeIpBanButton } from "@/components/admin/IpBanControls";
import { decryptIp, hashIpForBlocking } from "@/lib/security-log";
import { serviceClient } from "@/lib/supabase";
import { serverEnv } from "@/lib/env";

const WINDOW_DAYS = 30;
const MAX_ROWS = 500;

function retentionCutoff() {
  return new Date(Date.now() - WINDOW_DAYS * 24 * 60 * 60 * 1000).toISOString();
}

function currentTimestamp() {
  return Date.now();
}

const labels: Record<string, string> = {
  request_observed: "Requête observée",
  probe_suspected: "Sonde suspecte",
  admin_login_failed: "Connexion refusée",
  admin_login_succeeded: "Connexion réussie",
  admin_access_denied: "Accès admin refusé",
  admin_action: "Action admin",
  contact_rejected: "Contact rejeté",
  contact_received: "Message reçu",
};

function isHighSignal(type: string) {
  return type === "probe_suspected" || type === "admin_login_failed" || type === "admin_access_denied";
}

function isMissingIpBansTable(error: { code?: string; message: string } | null) {
  return Boolean(
    error &&
      (error.code === "PGRST205" ||
        error.code === "42P01" ||
        /could not find the table ['"]?public\.ip_bans['"]? in the schema cache/i.test(error.message)),
  );
}

export default async function SecurityCenter() {
  const supabase = serviceClient();
  const since = retentionCutoff();
  const now = currentTimestamp();
  const nowIso = new Date(now).toISOString();
  const [eventsResult, probesResult, failedLoginsResult, bansResult, activeBanCountResult] = await Promise.all([
    supabase
      .from("security_events")
      .select("id,event_type,method,path,status,ip_encrypted,country,user_agent,referrer,created_at")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(MAX_ROWS),
    supabase
      .from("security_events")
      .select("id", { count: "exact", head: true })
      .eq("event_type", "probe_suspected")
      .gte("created_at", since),
    supabase
      .from("security_events")
      .select("id", { count: "exact", head: true })
      .eq("event_type", "admin_login_failed")
      .gte("created_at", since),
    supabase
      .from("ip_bans")
      .select("id,ip_hash,ip_encrypted,reason,created_at,expires_at,revoked_at")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("ip_bans")
      .select("id", { count: "exact", head: true })
      .is("revoked_at", null)
      .or(`expires_at.is.null,expires_at.gt.${nowIso}`),
  ]);
  const bansTableMissing = isMissingIpBansTable(bansResult.error) || isMissingIpBansTable(activeBanCountResult.error);
  const ipBansReady = !bansTableMissing;
  if (
    eventsResult.error ||
    probesResult.error ||
    failedLoginsResult.error ||
    (bansResult.error && !isMissingIpBansTable(bansResult.error)) ||
    (activeBanCountResult.error && !isMissingIpBansTable(activeBanCountResult.error))
  ) {
    throw new Error(
      `Chargement du centre SOC impossible : ${
        eventsResult.error?.message ??
        probesResult.error?.message ??
        failedLoginsResult.error?.message ??
        bansResult.error?.message ??
        activeBanCountResult.error?.message
      }`,
    );
  }

  const events = eventsResult.data ?? [];
  const bans = ipBansReady ? (bansResult.data ?? []) : [];
  const activeBans = bans.filter((ban) => !ban.revoked_at && (!ban.expires_at || Date.parse(ban.expires_at) > now));
  const blockingConfigured = /^[\da-f]{64}$/i.test(serverEnv().ipHashSalt) &&
    /^[\da-f]{64}$/i.test(serverEnv().securityLogEncryptionKey);
  const activeHashes = new Set(activeBans.map((ban) => ban.ip_hash));
  return (
    <>
      <PageTitle title="Centre SOC" command="security --last 30d" />
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-mute">
        Journaux applicatifs conservés 30 jours. Les IP sont chiffrées avant stockage et visibles uniquement ici ;
        pays et IP ne sont renseignés que lorsque l’hébergement Vercel fournit ces informations. Une requête observée
        n’est pas à elle seule une preuve d’attaque.
      </p>

      <ul className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Requêtes journalisées", value: events.length },
          { label: "Sondes suspectes", value: probesResult.count ?? 0 },
          { label: "Échecs de connexion admin", value: failedLoginsResult.count ?? 0 },
          { label: "IP actuellement bloquées", value: ipBansReady ? (activeBanCountResult.count ?? 0) : "—" },
        ].map((stat) => (
          <li key={stat.label} className="rounded-3xl border border-line bg-surface p-5">
            <p className="font-mono text-[11px] text-mute">{stat.label}</p>
            <p className="mt-4 font-display text-4xl">{stat.value}</p>
          </li>
        ))}
      </ul>

      <section className="mb-8">
        <h2 className="mb-2 font-display text-2xl uppercase">Blocage d’adresses IP</h2>
        <p className="mb-4 max-w-3xl text-sm leading-relaxed text-mute">
          Le blocage est appliqué par l’application lorsque Vercel fournit une IP de confiance. Il ne remplace pas un
          pare-feu/WAF réseau ; si Supabase est indisponible, la vérification de blocage échoue en laissant passer la
          requête. Une IP dynamique ou partagée peut aussi bloquer d’autres personnes.
        </p>
        {!ipBansReady && (
          <p role="alert" className="mb-4 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm">
            La table des bannissements IP n’existe pas encore dans Supabase. Dans le SQL Editor, exécute
            {" "}supabase/migrations/20261113070000_ip_bans.sql, puis recharge cette page. Le reste du centre SOC reste
            disponible, mais les blocages IP sont désactivés tant que cette migration n’est pas appliquée.
          </p>
        )}
        {ipBansReady && !blockingConfigured && (
          <p role="alert" className="mb-4 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm">
            La table existe, mais le blocage reste désactivé. Configure IP_HASH_SALT et SECURITY_LOG_ENCRYPTION_KEY dans
            les variables d’environnement du serveur.
          </p>
        )}
        {ipBansReady && blockingConfigured && <IpBanForm />}

        <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-surface">
          {!ipBansReady ? (
            <p className="p-6 text-sm text-mute">Historique des blocages indisponible avant l’application de la migration.</p>
          ) : bans.length ? (
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead className="border-b border-line font-mono text-[11px] text-mute">
                <tr>
                  <th className="px-4 py-3 font-normal">IP</th>
                  <th className="px-4 py-3 font-normal">Motif</th>
                  <th className="px-4 py-3 font-normal">Créé le</th>
                  <th className="px-4 py-3 font-normal">Expiration / état</th>
                  <th className="px-4 py-3 font-normal">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {bans.map((ban) => {
                  const ip = decryptIp(ban.ip_encrypted);
                  const active = !ban.revoked_at && (!ban.expires_at || Date.parse(ban.expires_at) > now);
                  const status = ban.revoked_at
                    ? "Levée"
                    : active
                      ? ban.expires_at
                        ? `Expire le ${formatDateTime(ban.expires_at)}`
                        : "Permanent"
                      : "Expiré";
                  return (
                    <tr key={ban.id}>
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-xs">{ip}</td>
                      <td className="max-w-72 px-4 py-4 text-xs">{ban.reason}</td>
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-[11px] text-mute">
                        {formatDateTime(ban.created_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs">{status}</td>
                      <td className="px-4 py-4">
                        {active && <RevokeIpBanButton id={ban.id} />}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="p-6 text-sm text-mute">Aucune adresse bloquée récemment.</p>
          )}
        </div>
        {bans.length === 100 && <p className="mt-3 text-xs text-mute">Affichage limité aux 100 derniers blocages.</p>}
      </section>

      <h2 className="mb-3 font-display text-2xl uppercase">Événements de sécurité</h2>
      <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
        {events.length ? (
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead className="border-b border-line font-mono text-[11px] text-mute">
              <tr>
                <th className="px-4 py-3 font-normal">Date</th>
                <th className="px-4 py-3 font-normal">Événement</th>
                <th className="px-4 py-3 font-normal">Requête</th>
                <th className="px-4 py-3 font-normal">IP / pays</th>
                <th className="px-4 py-3 font-normal">Appareil / navigateur déclaré</th>
                <th className="px-4 py-3 font-normal">Provenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {events.map((event) => {
                const ip = event.ip_encrypted ? decryptIp(event.ip_encrypted) : null;
                const ipIsBlocked = ip ? activeHashes.has(hashIpForBlocking(ip)) : false;
                return (
                <tr key={event.id} className={isHighSignal(event.event_type) ? "bg-accent/5" : ""}>
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-[11px] text-mute">
                    {formatDateTime(event.created_at)}
                  </td>
                  <td className="px-4 py-4">
                    <span className={isHighSignal(event.event_type) ? "text-accent" : ""}>
                      {labels[event.event_type] ?? event.event_type}
                    </span>
                  </td>
                  <td className="max-w-64 px-4 py-4 font-mono text-xs">
                    <span>{event.method} {event.path}</span>
                    <span className="ml-2 text-mute">{event.status ?? "vu"}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-xs">
                    {ip ? (
                      <>
                        {ip}
                        {ipBansReady && blockingConfigured && !ipIsBlocked && <BanIpButton ip={ip} />}
                      </>
                    ) : "IP indisponible"}
                    {event.country ? <span className="ml-2 text-mute">{event.country}</span> : null}
                  </td>
                  <td className="max-w-72 px-4 py-4 text-xs text-mute">
                    <span className="line-clamp-2 break-all">{event.user_agent ?? "Non renseigné"}</span>
                  </td>
                  <td className="max-w-56 px-4 py-4 text-xs text-mute">
                    <span className="line-clamp-2 break-all">{event.referrer ?? "Accès direct"}</span>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className="p-8 text-sm text-mute">Aucun événement enregistré sur les 30 derniers jours.</p>
        )}
      </div>
      {events.length === MAX_ROWS && (
        <p className="mt-3 text-xs text-mute">Affichage limité aux {MAX_ROWS} événements les plus récents.</p>
      )}
    </>
  );
}
