import { ArrowUp } from "lucide-react";
import Link from "next/link";
import type { SiteDocument } from "@/content/cms-documents";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type FooterProps = { lang: Locale; t: Dictionary; identity: SiteDocument["identity"] };

/** Pied de page en barre d'état d'éditeur : branche, langue, encodage, lieu. */
export default function Footer({ lang, t, identity }: FooterProps) {
  return (
    <footer className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="flex flex-col gap-3 rounded-[1.5rem] border border-line bg-surface px-5 py-4 font-mono text-[11px] text-mute md:flex-row md:items-center md:justify-between md:rounded-full md:px-6">
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="flex items-center gap-2 text-fg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t.footer.status}
          </span>
          <span>main</span>
          <span className="uppercase">{lang}</span>
          <span>UTF-8</span>
          <span>{t.hero.city}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>
            © {new Date().getFullYear()} {identity.fullName}
          </span>
          <a href="#top" className="inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent">
            {t.ui.backTop} <ArrowUp className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <Link href={`/${lang}/privacy`} className="text-fg transition-colors hover:text-accent">
            {lang === "fr" ? "Confidentialité" : "Privacy"}
          </Link>
        </p>
      </div>
    </footer>
  );
}
