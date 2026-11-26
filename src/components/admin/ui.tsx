"use client";

import { useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { Check, Loader2, Trash2 } from "lucide-react";

export const inputClass =
  "w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-dim focus:border-accent focus:outline-none";

export function Field({
  label,
  hint,
  className = "",
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-1.5 text-xs text-mute ${className}`}>
      <span className="font-mono">{label}</span>
      {children}
      {hint && <span className="text-[11px] text-dim">{hint}</span>}
    </label>
  );
}

export function SubmitButton({ children, pendingLabel = "Enregistrement…" }: { children: React.ReactNode; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm text-bg transition-colors hover:bg-accent disabled:opacity-60"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
      {pending ? pendingLabel : children}
    </button>
  );
}

export function FormError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm text-fg">
      {error}
    </p>
  );
}

export function actionError(error: unknown) {
  return error instanceof Error && error.message ? error.message : "Action impossible. Réessaie après actualisation.";
}

/** Suppression en deux temps, sans boîte de dialogue du navigateur. */
export function DeleteButton({ onDelete, label = "Supprimer" }: { onDelete: () => Promise<void>; label?: string }) {
  const [armed, setArmed] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  return (
    <span className="flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={pending}
        onBlur={() => setArmed(false)}
        onClick={() => {
          if (!armed) {
            setArmed(true);
            return;
          }
          startTransition(async () => {
            try {
              await onDelete();
              setError("");
            } catch (cause) {
              setError(actionError(cause));
              setArmed(false);
            }
          });
        }}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs transition-colors ${
          armed ? "bg-red-600 text-white" : "border border-line text-mute hover:border-red-500 hover:text-red-500"
        }`}
      >
        <Trash2 className="h-3.5 w-3.5" />
        {pending ? "Suppression…" : armed ? "Confirmer" : label}
      </button>
      {error && (
        <span role="alert" className="max-w-48 text-[11px] text-accent">
          {error}
        </span>
      )}
    </span>
  );
}

export function PublishToggle({ published, onToggle }: { published: boolean; onToggle: (next: boolean) => Promise<void> }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  return (
    <span className="flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            try {
              await onToggle(!published);
              setError("");
            } catch (cause) {
              setError(actionError(cause));
            }
          })
        }
        className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
          published ? "bg-accent/20 text-fg" : "bg-surface-2 text-mute"
        } disabled:opacity-60`}
      >
        {published ? "● publié" : "○ brouillon"}
      </button>
      {error && (
        <span role="alert" className="max-w-48 text-[11px] text-accent">
          {error}
        </span>
      )}
    </span>
  );
}
