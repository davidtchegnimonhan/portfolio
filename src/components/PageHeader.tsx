import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Locale } from "@/i18n/config";
import Reveal from "./Reveal";

type PageHeaderProps = {
  lang: Locale;
  path: string;
  title: string;
  lede: string;
  backLabel: string;
};

/** En-tête des espaces dédiés (Projets, Créations). */
export default function PageHeader({ lang, path, title, lede, backLabel }: PageHeaderProps) {
  return (
    <header id="top" className="px-5 pb-14 pt-32 md:px-10 md:pb-20 md:pt-40 lg:px-16">
      <Reveal className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-mute">
        <Link
          href={`/${lang}`}
          className="group inline-flex items-center gap-2 rounded-full border border-line py-1.5 pl-2 pr-4 transition-colors hover:border-accent hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={1.5} />
          {backLabel}
        </Link>
        <p>
          <span className="text-accent">~/david</span>
          <span className="mx-2 text-dim">$</span>
          ls ./{path}
        </p>
      </Reveal>
      <div className="mt-10 grid items-end gap-6 md:grid-cols-12">
        <Reveal delay={0.06} className="md:col-span-8">
          <h1 className="font-display text-[clamp(3.5rem,13vw,12rem)] uppercase leading-[0.9]">{title}</h1>
        </Reveal>
        <Reveal delay={0.12} className="md:col-span-4 md:pb-4">
          <p className="max-w-sm leading-relaxed text-mute md:ml-auto md:text-right">{lede}</p>
        </Reveal>
      </div>
    </header>
  );
}
