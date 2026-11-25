"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import type { NavId } from "@/content/data";
import type { SiteDocument } from "@/content/cms-documents";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitch, ThemeToggle } from "./Controls";

type NavProps = {
  lang: Locale;
  sections: Dictionary["sections"];
  ui: Dictionary["ui"];
  identity: SiteDocument["identity"];
  navItems: SiteDocument["navItems"];
};

/**
 * Barre flottante en capsule. Sur l'accueil, elle reste cachée tant que le hero
 * est à l'écran (il porte ses propres contrôles). Ailleurs, elle est toujours là.
 */
export default function Nav({ lang, sections, ui, identity, navItems }: NavProps) {
  const pathname = usePathname();
  const home = pathname === `/${lang}`;
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => setPastHero(y > window.innerHeight * 0.75));

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const hrefFor = (item: SiteDocument["navItems"][number]) => {
    if (item.page) return `/${lang}/${item.id}`;
    return home ? `#${item.id}` : `/${lang}#${item.id}`;
  };

  const isCurrent = (id: NavId) => pathname === `/${lang}/${id}`;
  const shown = !home || pastHero || open;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4"
        initial={false}
        animate={{ y: shown ? 0 : -90, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        inert={!shown}
      >
        <nav
          aria-label={ui.mainNav}
          className="flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-line bg-bg/75 py-1.5 pl-4 pr-1.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        >
          <Link href={`/${lang}`} className="font-display text-lg tracking-wide" onClick={() => setOpen(false)}>
            {identity.monogram}
            <span className="sr-only">{ui.home}</span>
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={hrefFor(item)}
                  aria-current={isCurrent(item.id) ? "page" : undefined}
                  className={`rounded-full px-2.5 py-1.5 text-[13px] transition-colors hover:bg-surface-2 hover:text-fg ${
                    isCurrent(item.id) ? "bg-surface-2 text-fg" : "text-mute"
                  }`}
                >
                  {sections[item.id]}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <a
              href={`/api/cv/${lang}`}
              target="_blank"
              rel="noopener"
              className="mr-1 hidden rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent sm:inline-block"
            >
              {ui.cv} ↓
            </a>
            <LanguageSwitch lang={lang} ui={ui} />
            <ThemeToggle ui={ui} />
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
              <span className="sr-only">{open ? ui.closeMenu : ui.openMenu}</span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-5 pb-10 pt-24 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* mt-auto plutôt que justify-end : la liste reste défilable sur les petits écrans. */}
            <ul className="mt-auto">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={hrefFor(item)}
                    onClick={(e) => {
                      setOpen(false);
                      if (item.page || !home) return;
                      // Lenis est arrêté tant que le menu est ouvert : on défile après sa fermeture.
                      e.preventDefault();
                      setTimeout(() => {
                        if (lenis) lenis.scrollTo(`#${item.id}`);
                        else document.getElementById(item.id)?.scrollIntoView();
                      }, 60);
                    }}
                    className="flex items-baseline justify-between py-2.5 font-display text-[clamp(1.9rem,9vw,2.6rem)] uppercase"
                  >
                    {sections[item.id]}
                    <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
