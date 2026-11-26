"use client";

import { useActionState, useState, useTransition } from "react";
import { banIp, banIpFromEvent, revokeIpBan, type ActionState } from "@/app/admin/actions";
import { actionError, Field, FormError, inputClass, SubmitButton } from "./ui";

const initialState: ActionState = {};

export function IpBanForm() {
  const [state, action] = useActionState<ActionState, FormData>(banIp, initialState);
  return (
    <form action={action} className="grid gap-4 rounded-3xl border border-line bg-surface p-5 md:grid-cols-2">
      <Field label="Adresse IPv4 ou IPv6">
        <input name="ip" type="text" inputMode="text" required placeholder="203.0.113.10 ou 2001:db8::1" className={inputClass} />
      </Field>
      <Field label="Durée">
        <select name="duration" defaultValue="24h" className={inputClass}>
          <option value="1h">1 heure</option>
          <option value="24h">24 heures</option>
          <option value="7d">7 jours</option>
          <option value="permanent">Jusqu’à révocation manuelle</option>
        </select>
      </Field>
      <Field label="Motif" className="md:col-span-2">
        <input name="reason" type="text" minLength={3} maxLength={300} required placeholder="Ex. tentatives répétées de connexion" className={inputClass} />
      </Field>
      <div className="flex flex-col gap-3 md:col-span-2">
        <FormError error={state.error} />
        {state.ok && <p role="status" className="text-sm text-accent">Blocage enregistré.</p>}
        <SubmitButton pendingLabel="Blocage…">Bloquer l’IP</SubmitButton>
      </div>
    </form>
  );
}

export function BanIpButton({ ip }: { ip: string }) {
  const [state, setState] = useState<ActionState>(initialState);
  const [pending, startTransition] = useTransition();
  return (
    <div className="mt-2">
      <button
        type="button"
        disabled={pending || state.ok}
        onClick={() =>
          startTransition(async () => {
            try {
              setState(await banIpFromEvent(ip));
            } catch (cause) {
              setState({ error: actionError(cause) });
            }
          })
        }
        className="rounded-full border border-line px-3 py-1.5 text-[11px] text-mute transition-colors hover:border-accent hover:text-fg disabled:opacity-60"
      >
        {pending ? "Blocage…" : state.ok ? "IP bloquée 24 h" : "Bloquer 24 h"}
      </button>
      {state.error && <p role="alert" className="mt-1 max-w-48 text-[11px] text-accent">{state.error}</p>}
    </div>
  );
}

export function RevokeIpBanButton({ id }: { id: string }) {
  const [state, setState] = useState<ActionState>(initialState);
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={pending || state.ok}
        onClick={() =>
          startTransition(async () => {
            try {
              setState(await revokeIpBan(id));
            } catch (cause) {
              setState({ error: actionError(cause) });
            }
          })
        }
        className="rounded-full border border-line px-3 py-1.5 text-[11px] text-mute transition-colors hover:border-accent hover:text-fg disabled:opacity-60"
      >
        {pending ? "Mise à jour…" : state.ok ? "Blocage levé" : "Lever le blocage"}
      </button>
      {state.error && <p role="alert" className="max-w-48 text-[11px] text-accent">{state.error}</p>}
    </div>
  );
}
