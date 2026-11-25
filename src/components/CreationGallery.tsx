"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { CREATION_CATEGORIES, type CreationCategory } from "@/content/data";
import type { Dictionary } from "@/i18n/dictionaries";
import FilterPills from "./FilterPills";

/** Visuel prêt à afficher : URL résolue et ratio réel de l'image. */
export type GalleryItem = {
  id: string;
  title: string;
  category: CreationCategory;
  year: number | null;
  src: string;
  ratio: string;
};

type GalleryProps = {
  items: GalleryItem[];
  t: Dictionary["creations"];
  ui: Dictionary["ui"];
  /** Nombre maximal de visuels (aperçu de l'accueil). Sans limite : filtres visibles. */
  limit?: number;
};

export default function CreationGallery({ items: all, t, ui, limit }: GalleryProps) {
  const [filter, setFilter] = useState<CreationCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const filtered = all.filter((creation) => filter === "all" || creation.category === filter);
  const items = limit ? filtered.slice(0, limit) : filtered;
  const current = openIndex === null ? null : items[openIndex];

  useEffect(() => {
    if (openIndex === null) return;
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, items.length, lenis]);

  // À la fermeture, le focus revient sur le visuel qui avait ouvert la visionneuse.
  useEffect(() => {
    if (openIndex === null) lastTrigger.current?.focus();
  }, [openIndex]);

  return (
    <>
      {!limit && (
        <div className="mb-10">
          <FilterPills
            label={ui.filter}
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: ui.all, count: all.length },
              ...CREATION_CATEGORIES.map((category) => ({
                value: category,
                label: t.categories[category],
                count: all.filter((creation) => creation.category === category).length,
              })),
            ]}
          />
        </div>
      )}

      {items.length === 0 && (
        <p className="rounded-[1.75rem] border border-dashed border-line px-6 py-16 text-center font-mono text-sm text-mute">
          {t.empty}
        </p>
      )}

      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((creation, i) => (
          <motion.li
            key={creation.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 break-inside-avoid"
          >
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpenIndex(i);
              }}
              className="group block w-full rounded-[1.75rem] border border-line bg-surface p-2 text-left transition-colors hover:border-fg/30"
            >
              <span className="relative block overflow-hidden rounded-[1.35rem]" style={{ aspectRatio: creation.ratio }}>
                <span className="absolute inset-0 block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                  <Image
                    src={creation.src}
                    alt={creation.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </span>
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-bg/80 text-fg opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span className="sr-only">
                    {t.open} {creation.title}
                  </span>
                </span>
              </span>
              <span className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
                <span>{creation.title}</span>
                <span className="font-mono text-[11px] text-mute">{t.categories[creation.category]}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {current && openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[60] flex flex-col bg-bg/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpenIndex(null)}
          >
            <div className="flex items-center justify-between px-5 py-4 font-mono text-xs text-mute md:px-8">
              <span>
                {String(openIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenIndex(null)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-accent"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
                <span className="sr-only">{t.close}</span>
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center gap-3 px-3 pb-6 md:gap-6 md:px-8">
              <LightboxArrow
                label={t.previous}
                onClick={() => setOpenIndex((openIndex - 1 + items.length) % items.length)}
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </LightboxArrow>

              <motion.figure
                key={current.id}
                className="flex h-full min-h-0 max-w-3xl flex-1 flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image et légende partagent la même largeur, bornée par la hauteur d'écran. */}
                <div className="w-full" style={{ maxWidth: `calc((100svh - 11rem) * (${current.ratio}))` }}>
                  <div className="relative w-full overflow-hidden rounded-[1.5rem]" style={{ aspectRatio: current.ratio }}>
                    <Image src={current.src} alt={current.title} fill sizes="90vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-4 flex w-full items-baseline justify-between gap-4 text-sm">
                    <span>{current.title}</span>
                    <span className="font-mono text-xs text-mute">
                      {t.categories[current.category]}
                      {current.year && ` · ${current.year}`}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>

              <LightboxArrow label={t.next} onClick={() => setOpenIndex((openIndex + 1) % items.length)}>
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </LightboxArrow>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LightboxArrow({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent"
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}
