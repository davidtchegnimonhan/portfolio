"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, RefreshCw } from "lucide-react";
import { refreshMedium } from "@/app/admin/actions";
import { actionError } from "./ui";

export default function RefreshMedium() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  return (
    <span className="flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            try {
              await refreshMedium();
              setDone(true);
              setError("");
            } catch (cause) {
              setError(actionError(cause));
            }
          })
        }
        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent disabled:opacity-60"
      >
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : done ? <Check className="h-4 w-4 text-accent" /> : <RefreshCw className="h-4 w-4" />}
        {done ? "Articles actualisés" : "Actualiser maintenant"}
      </button>
      {error && (
        <span role="alert" className="max-w-64 text-[11px] text-accent">
          {error}
        </span>
      )}
    </span>
  );
}
