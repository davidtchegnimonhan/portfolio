import { ArrowUpRight, FileDown } from "lucide-react";
import type { SiteDocument } from "@/content/cms-documents";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type ContactProps = { lang: Locale; t: Dictionary["contact"]; ui: Dictionary["ui"]; title: string; links: SiteDocument["links"] };

export default function Contact({ lang, t, ui, title, links }: ContactProps) {
  const [user, domain] = links.email.split("@");
  const networks = [
    { label: "GitHub", handle: "davidtchegnimonhan", href: links.github },
    { label: "LinkedIn", handle: "david-tchegnimonhan", href: links.linkedin },
    { label: "Medium", handle: "@davidtchegnimonhan", href: links.medium },
    { label: "Hack The Box", handle: t.publicProfile, href: links.hackthebox },
    { label: "TryHackMe", handle: "davidtchegnimonh", href: links.tryhackme },
  ];

  return (
    <section id="contact" className="px-5 pb-16 pt-24 md:px-10 md:pt-32 lg:px-16">
      <SectionHead id="contact" title={title} lede={t.lede} />

      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <ContactForm lang={lang} t={t} />
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-3">
          <p className="px-2 font-mono text-xs text-mute">{t.direct}</p>
          <a
            href={`mailto:${links.email}`}
            className="group flex items-center justify-between gap-4 rounded-[2rem] border border-line bg-surface px-6 py-6 transition-colors hover:border-accent"
          >
            <span className="min-w-0 font-display text-[clamp(1.2rem,2.6vw,2rem)] uppercase leading-none">
              {user}@<wbr />
              {domain}
            </span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-fg text-bg transition-colors group-hover:bg-accent">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
            </span>
          </a>

          <a
            href={`/api/cv/${lang}`}
            target="_blank"
            rel="noopener"
            className="group flex items-center justify-between gap-4 rounded-full border border-line py-3 pl-6 pr-3 transition-colors hover:border-accent"
          >
            <span className="flex flex-col leading-tight">
              <span className="font-display text-xl uppercase">{ui.downloadCv}</span>
              <span className="font-mono text-[11px] text-mute">PDF · {lang.toUpperCase()}</span>
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-surface-2 transition-colors group-hover:bg-accent group-hover:text-bg">
              <FileDown className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </a>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {networks.map((network) => (
              <li key={network.label}>
                <a
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center justify-between gap-3 rounded-full border border-line py-2.5 pl-5 pr-2.5 transition-colors hover:border-accent"
                >
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="font-display text-lg uppercase">{network.label}</span>
                    <span className="truncate font-mono text-[11px] text-mute">{network.handle}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 transition-colors group-hover:bg-accent group-hover:text-bg">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
