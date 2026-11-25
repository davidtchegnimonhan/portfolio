"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, RefreshCw } from "lucide-react";
import { refreshMedium } from "@/app/admin/actions";

export default function RefreshMedium() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await refreshMedium();
          setDone(true);
        })
      }
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent disabled:opacity-60"
    >
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : done ? <Check className="h-4 w-4 text-accent" /> : <RefreshCw className="h-4 w-4" />}
      {done ? "Articles actualisés" : "Actualiser maintenant"}
    </button>
  );
}
