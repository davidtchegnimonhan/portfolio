"use client";

import { useState, useTransition } from "react";
import { Archive, Inbox, MailOpen } from "lucide-react";
import { deleteMessage, setMessageStatus } from "@/app/admin/actions";
import { actionError, DeleteButton } from "./ui";

export default function MessageActions({ id, status }: { id: string; status: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const button =
    "inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-mute transition-colors hover:border-fg/40 hover:text-fg disabled:opacity-60";

  function changeStatus(next: string) {
    startTransition(async () => {
      try {
        await setMessageStatus(id, next);
        setError("");
      } catch (cause) {
        setError(actionError(cause));
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {status !== "new" && (
        <button type="button" disabled={pending} className={button} onClick={() => changeStatus("new")}>
          <MailOpen className="h-3.5 w-3.5" /> Marquer non lu
        </button>
      )}
      {status === "archived" ? (
        <button type="button" disabled={pending} className={button} onClick={() => changeStatus("read")}>
          <Inbox className="h-3.5 w-3.5" /> Désarchiver
        </button>
      ) : (
        <button type="button" disabled={pending} className={button} onClick={() => changeStatus("archived")}>
          <Archive className="h-3.5 w-3.5" /> Archiver
        </button>
      )}
      <DeleteButton onDelete={() => deleteMessage(id)} />
      {error && (
        <p role="alert" className="w-full text-[11px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
