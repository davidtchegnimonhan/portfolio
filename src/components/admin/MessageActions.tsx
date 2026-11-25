"use client";

import { useTransition } from "react";
import { Archive, Inbox, MailOpen } from "lucide-react";
import { deleteMessage, setMessageStatus } from "@/app/admin/actions";
import { DeleteButton } from "./ui";

export default function MessageActions({ id, status }: { id: string; status: string }) {
  const [pending, startTransition] = useTransition();
  const button =
    "inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-mute transition-colors hover:border-fg/40 hover:text-fg disabled:opacity-60";

  return (
    <div className="flex flex-wrap gap-2">
      {status !== "new" && (
        <button type="button" disabled={pending} className={button} onClick={() => startTransition(() => setMessageStatus(id, "new"))}>
          <MailOpen className="h-3.5 w-3.5" /> Marquer non lu
        </button>
      )}
      {status === "archived" ? (
        <button type="button" disabled={pending} className={button} onClick={() => startTransition(() => setMessageStatus(id, "read"))}>
          <Inbox className="h-3.5 w-3.5" /> Désarchiver
        </button>
      ) : (
        <button type="button" disabled={pending} className={button} onClick={() => startTransition(() => setMessageStatus(id, "archived"))}>
          <Archive className="h-3.5 w-3.5" /> Archiver
        </button>
      )}
      <DeleteButton onDelete={() => deleteMessage(id)} />
    </div>
  );
}
