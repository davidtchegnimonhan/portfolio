import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import PageTitle, { formatDateTime, StatusBadge } from "@/components/admin/PageTitle";
import RefreshMedium from "@/components/admin/RefreshMedium";
import { isMailerConfigured } from "@/lib/mailer";
import { serviceClient } from "@/lib/supabase";

export default async function Overview() {
  const supabase = serviceClient();
  const count = async (table: string, filter?: [string, string | boolean]) => {
    let query = supabase.from(table).select("id", { count: "exact", head: true });
    if (filter) query = query.eq(filter[0], filter[1]);
    return (await query).count ?? 0;
  };

  const [unread, messages, creations, poems, certifications, events, latest] = await Promise.all([
    count("messages", ["status", "new"]),
    count("messages"),
    count("creations"),
    count("poems"),
    count("certifications"),
    count("events"),
    supabase.from("messages").select("id,name,subject,status,created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats = [
    { label: "Messages non lus", value: unread, href: "/admin/messages?status=new", strong: true },
    { label: "Messages", value: messages, href: "/admin/messages" },
    { label: "Créations", value: creations, href: "/admin/creations" },
    { label: "Poèmes", value: poems, href: "/admin/poems" },
    { label: "Certifications", value: certifications, href: "/admin/certifications" },
    { label: "Événements", value: events, href: "/admin/events" },
  ];

  return (
    <>
      <PageTitle title="Vue d’ensemble" command="status" />

      {!isMailerConfigured() && (
        <p className="mb-6 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
          L’envoi de réponses n’est pas configuré : les messages sont conservés dans le backoffice, mais tu ne peux pas encore répondre par e-mail.
          Renseignez <code className="font-mono">SMTP_USER</code> et <code className="font-mono">SMTP_PASS</code>.
        </p>
      )}

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => (
          <li key={stat.label}>
            <Link
              href={stat.href}
              className={`flex h-full flex-col justify-between gap-6 rounded-3xl border p-5 transition-colors hover:border-accent ${
                stat.strong && stat.value > 0 ? "border-accent bg-accent/10" : "border-line bg-surface"
              }`}
            >
              <span className="font-mono text-[11px] text-mute">{stat.label}</span>
              <span className="font-display text-5xl leading-none">{stat.value}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-3xl border border-line bg-surface p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl uppercase">Derniers messages</h2>
            <Link href="/admin/messages" className="inline-flex items-center gap-1 font-mono text-xs text-mute hover:text-fg">
              Tout voir <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {latest.data?.length ? (
            <ul className="divide-y divide-line">
              {latest.data.map((message) => (
                <li key={message.id}>
                  <Link href={`/admin/messages/${message.id}`} className="flex items-center gap-3 py-3 hover:text-accent">
                    <StatusBadge status={message.status} />
                    <span className="min-w-0 flex-1 truncate">
                      <strong className="font-medium">{message.name}</strong>
                      <span className="text-mute"> · {message.subject || "Sans sujet"}</span>
                    </span>
                    <span className="hidden font-mono text-[11px] text-mute sm:inline">{formatDateTime(message.created_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-sm text-mute">Aucun message pour l’instant.</p>
          )}
        </section>

        <div className="flex flex-col gap-5">
          <section className="rounded-3xl border border-line bg-surface p-5 md:p-6">
            <h2 className="font-display text-2xl uppercase">Articles Medium</h2>
            <p className="mt-2 text-sm text-mute">
              Les nouveaux articles apparaissent seuls sur le site en moins d’une heure. Pour les afficher tout de suite :
            </p>
            <div className="mt-5">
              <RefreshMedium />
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-surface p-5 md:p-6">
            <h2 className="font-display text-2xl uppercase">CV</h2>
            <p className="mt-2 text-sm text-mute">
              Généré automatiquement, avec le lien et le QR code du portfolio. Le contenu se modifie dans{" "}
              <code className="font-mono text-xs">src/content/cv.ts</code>.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {(["fr", "en"] as const).map((lang) => (
                <a
                  key={lang}
                  href={`/api/cv/${lang}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent"
                >
                  <FileDown className="h-4 w-4" /> CV {lang.toUpperCase()}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
