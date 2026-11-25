"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { EventRow } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type EventsProps = { lang: Locale; events: EventRow[]; t: Dictionary["events"]; title: string };

function eventDate(event: EventRow, lang: Locale) {
  if (!event.year) return null;
  if (!event.month) return String(event.year);
  return new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(new Date(event.year, event.month - 1));
}

/** Frise verticale : date à gauche, événement à droite, photo quand elle existe. */
export default function Events({ lang, events, t, title }: EventsProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleEvents = expanded ? events : events.slice(0, 3);

  return (
    <section id="events" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="events" title={title} lede={t.lede} />

      {events.length === 0 ? (
        <p className="rounded-[1.75rem] border border-dashed border-line px-6 py-16 text-center font-mono text-sm text-mute">
          {t.empty}
        </p>
      ) : (
        <>
          <ol id="events-list" className="relative border-l border-line md:ml-40">
            {visibleEvents.map((event, i) => {
              const role = lang === "fr" ? event.role_fr : event.role_en;
              const description = lang === "fr" ? event.description_fr : event.description_en;
              const photo = mediaUrl(event.photo_path);
              const date = eventDate(event, lang);
              return (
                <Reveal
                  as="li"
                  key={event.id}
                  delay={Math.min(i, 3) * 0.05}
                  className="relative pb-12 pl-8 last:pb-0 md:pl-12"
                >
                  <span
                    className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-accent bg-bg"
                    aria-hidden="true"
                  />
                  {date && (
                    <p className="mb-2 font-mono text-xs text-mute md:absolute md:-left-40 md:top-1 md:mb-0 md:w-32 md:text-right">
                      {date}
                    </p>
                  )}
                  <div className="grid gap-5 rounded-[1.75rem] border border-line bg-surface p-5 transition-colors hover:border-fg/30 md:grid-cols-[1fr_auto] md:p-7">
                    <div>
                      <p className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-fg">{t.kinds[event.kind]}</span>
                        {event.organizer && <span className="text-mute">{event.organizer}</span>}
                      </p>
                      <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] uppercase leading-none">
                        {event.title}
                      </h3>
                      {role && (
                        <p className="mt-2 text-sm text-accent">
                          <span className="font-mono">{"> "}</span>
                          {role}
                        </p>
                      )}
                      {description && <p className="mt-4 max-w-2xl leading-relaxed text-fg/80">{description}</p>}
                      {event.link && (
                        <a
                          href={event.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] transition-colors hover:border-accent hover:text-accent"
                        >
                          {t.seePost} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                    {photo && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] md:w-56">
                        <Image
                          src={photo}
                          alt={event.title}
                          fill
                          sizes="(min-width: 768px) 224px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </ol>
          {events.length > 3 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                aria-controls="events-list"
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 font-mono text-xs text-mute transition-colors hover:border-accent hover:text-fg"
              >
                {expanded ? t.showLess : t.showAll}
                <span className="text-dim">[{String(events.length).padStart(2, "0")}]</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
