"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };
type ErrorKey = keyof Dictionary["contact"]["errors"];

const field =
  "w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-dim transition-colors focus:border-accent focus:outline-none";

export default function ContactForm({ lang, t }: { lang: Locale; t: Dictionary["contact"] }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // Horodatage d'ouverture : le serveur écarte les envois trop rapides pour être humains.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale: lang, startedAt: startedAt.current }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (response.ok && result.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      const key = (result.error && result.error in t.errors ? result.error : "generic") as ErrorKey;
      setStatus({ state: "error", message: t.errors[key] });
    } catch {
      setStatus({ state: "error", message: t.errors.generic });
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-[2rem] border border-line bg-surface p-5 md:p-8">
      <p className="font-mono text-xs text-mute">
        <span className="text-accent">POST</span> /api/contact
      </p>
      <h3 className="mt-3 font-display text-3xl uppercase md:text-4xl">{t.formTitle}</h3>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-mute">
          {t.name}
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-mute">
          {t.email}
          <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-mute sm:col-span-2">
          {t.subject}
          <input name="subject" maxLength={200} placeholder={t.subjectPlaceholder} className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-mute sm:col-span-2">
          {t.message}
          <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={`${field} resize-y`} />
        </label>
        {/* Champ piège : caché aux humains et aux lecteurs d'écran, rempli par les robots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-mute">
          {t.privacy}{" "}
          <Link href={`/${lang}/privacy`} className="text-fg underline underline-offset-2">
            {lang === "fr" ? "En savoir plus" : "Read more"}
          </Link>
        </p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-6 pr-2 text-bg transition-colors hover:bg-accent disabled:opacity-60"
        >
          {status.state === "sending" ? t.sending : t.send}
          <span className="grid h-9 w-9 place-items-center rounded-full bg-bg text-fg">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" strokeWidth={1.5} />
          </span>
        </button>
      </div>

      <div aria-live="polite" className="min-h-0">
        <AnimatePresence>
          {(status.state === "sent" || status.state === "error") && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm ${
                status.state === "sent" ? "bg-accent/15 text-fg" : "bg-surface-2 text-fg"
              }`}
            >
              {status.state === "sent" && <Check className="h-4 w-4 text-accent" strokeWidth={2} />}
              {status.state === "error" ? status.message : t.sent}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
