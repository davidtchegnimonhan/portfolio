"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, SquareTerminal } from "lucide-react";
import type { SiteDocument } from "@/content/cms-documents";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitch, ThemeToggle } from "./Controls";
import Monogram from "./Monogram";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Le titre existe en deux couches identiques, de part et d'autre de la photo :
 * pleine en dessous, en contour au-dessus. Hors de la photo les deux se
 * confondent, sur le visage il ne reste que le contour.
 */
function Title({ firstName, tagline, outline = false }: { firstName: string; tagline: string; outline?: boolean }) {
  const tone = outline ? "text-outline" : "text-fg";
  return (
    <div className={`flex flex-col items-center font-display uppercase leading-[0.8] ${tone}`}>
      <span className="block text-[min(46vw,50svh)] tracking-[-0.02em] md:text-[min(38vw,50svh)]">
        {firstName}
      </span>
      {/* Le curseur est hors flux : il ne décale pas le centrage, identique dans les deux couches. */}
      <span className="relative mt-[0.9vw] block text-[min(12.8vw,14svh)] tracking-[0.02em] md:text-[min(10.6vw,14svh)]">
        {tagline.replace(/ /g, "\u00a0")}
        <span className="absolute left-full top-0 ml-[0.08em] animate-[blink_1.1s_steps(1)_infinite]">_</span>
      </span>
    </div>
  );
}

/** Les deux couches du titre doivent entrer exactement ensemble. */
function TitleEntrance({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }}>
      {children}
    </motion.div>
  );
}

type HeroProps = { lang: Locale; t: Dictionary["hero"]; ui: Dictionary["ui"]; identity: SiteDocument["identity"] };

export default function Hero({ lang, t, ui, identity }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.08]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const corner = "absolute text-[10px] uppercase tracking-[0.24em] text-mute md:text-[11px]";
  const appear = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { delay, duration: 0.8 },
  });

  return (
    <section ref={ref} id="top" aria-label={t.heading} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-bg">
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-0 z-40 [&>*]:pointer-events-auto"
      >
        <motion.p className={`${corner} left-5 top-5 max-w-[9.5rem] leading-relaxed sm:max-w-none md:left-10 md:top-8`} {...appear(0.9)}>
          {t.label.join(" · ")}
        </motion.p>

        <motion.div
          className="absolute left-5 top-[4.5rem] sm:top-12 md:left-10 md:top-16"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease }}
        >
          <p className="flex animate-[float_5s_ease-in-out_infinite] items-center gap-2 rounded-full border border-line bg-bg/70 py-1.5 pl-2 pr-3 font-mono text-[10px] text-fg/90 backdrop-blur-sm md:text-[11px]">
            <SquareTerminal className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            {t.badge}
          </p>
        </motion.div>

        <motion.div className="absolute right-4 top-4 flex items-center gap-2 md:right-8 md:top-6" {...appear(0.9)}>
          <span className={`${corner.replace("absolute ", "")} mr-2 hidden text-fg lg:inline`}>{identity.displayName}</span>
          <div className="flex items-center gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur-sm">
            <LanguageSwitch lang={lang} ui={ui} />
            <ThemeToggle ui={ui} />
          </div>
          <a
            href="#about"
            className="hidden h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors hover:text-fg sm:grid"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-[bounce_2.2s_ease-in-out_infinite]" strokeWidth={1.5} />
            <span className="sr-only">{t.scroll}</span>
          </a>
        </motion.div>

        <motion.p
          className={`${corner} bottom-6 left-5 max-w-[11rem] leading-relaxed text-fg md:bottom-8 md:left-10 md:max-w-none`}
          {...appear(1.1)}
        >
          {identity.fullName}
          <span className="block text-mute">{t.city}</span>
        </motion.p>

        <motion.div
          className="absolute bottom-4 right-4 w-16 md:bottom-6 md:right-8 md:w-24"
          initial={{ opacity: 0, rotate: -40 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 1.1, duration: 1.2, ease }}
        >
          <Monogram identity={identity} />
        </motion.div>
      </motion.div>

      {/* Trame de circuit, à peine perceptible */}
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.05]" aria-hidden="true">
        <defs>
          <pattern id="hero-circuit" width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M0 30 H40 L55 45 H120 M30 0 V20 L45 35 M90 45 V80 L105 95 H120 M0 90 H25 L40 105 V120 M60 120 V100 L75 85 H90"
              fill="none"
              stroke="var(--fg)"
              strokeWidth="1"
            />
            <circle cx="40" cy="30" r="2.5" fill="var(--fg)" />
            <circle cx="90" cy="80" r="2.5" fill="none" stroke="var(--fg)" />
            <circle cx="45" cy="35" r="1.5" fill="var(--fg)" />
            <circle cx="25" cy="90" r="2.5" fill="none" stroke="var(--fg)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-circuit)" />
      </svg>

      {/* Couche 1 : titre plein, sous la photo */}
      <motion.div style={{ y: titleY }} className="absolute inset-x-0 top-[47%] z-10 -translate-y-1/2" aria-hidden="true">
        <TitleEntrance>
          <Title firstName={identity.firstName} tagline={t.tagline} />
        </TitleEntrance>
      </motion.div>

      {/* Photo */}
      <motion.div
        style={{ y: photoY, scale: photoScale }}
        className="absolute left-1/2 top-[53%] z-20 w-[min(64vw,46svh)] -translate-x-1/2 -translate-y-1/2 md:w-[min(30vw,46svh)]"
      >
        <motion.div
          className="grain relative aspect-[575/850] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent_98%)]"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.15 }}
        >
          <Image
            src="/david-portrait.jpg"
            alt={t.photoAlt}
            fill
            preload
            sizes="(min-width: 768px) 30vw, 64vw"
            className="object-cover object-[50%_20%] [filter:var(--photo-filter)]"
          />
        </motion.div>
      </motion.div>

      {/* Couche 2 : même titre en contour, au-dessus de la photo */}
      <motion.div
        style={{ y: titleY }}
        className="pointer-events-none absolute inset-x-0 top-[47%] z-30 -translate-y-1/2"
        aria-hidden="true"
      >
        <TitleEntrance>
          <Title firstName={identity.firstName} tagline={t.tagline} outline />
        </TitleEntrance>
      </motion.div>

      <h1 className="sr-only">{t.heading}</h1>
    </section>
  );
}
