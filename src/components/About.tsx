import type { InterestId, SpokenLanguageCode } from "@/content/data";
import type { SiteDocument } from "@/content/cms-documents";
import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type AboutProps = {
  t: Dictionary["about"];
  interests: Dictionary["interests"];
  languages: Dictionary["languages"];
  interestIds: readonly InterestId[];
  spokenLanguages: readonly { code: SpokenLanguageCode; native: string }[];
  links: SiteDocument["links"];
  title: string;
};

export default function About({ t, interests, languages, interestIds, spokenLanguages, links, title }: AboutProps) {
  return (
    <section id="about" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="about" title={title} />

      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-7">
          <p className="text-[clamp(1.5rem,3.1vw,2.75rem)] font-light leading-[1.18] tracking-[-0.01em]">
            {t.statement}
          </p>
        </Reveal>
        <Reveal className="md:col-span-4 md:col-start-9 md:pt-3" delay={0.1}>
          <p className="max-w-md text-base leading-relaxed text-mute">{t.intro}</p>
        </Reveal>
        <Reveal className="md:col-span-7" delay={0.16}>
          <blockquote className="border-l-2 border-accent/50 pl-6 text-base italic leading-relaxed text-fg/85 md:text-lg">
            {t.quote}
          </blockquote>
        </Reveal>
      </div>

      {/* Comprendre l'attaque et tenir la défense se rejoignent au centre : le SOC. */}
      <Reveal className="my-20 md:my-32">
        <div className="grid grid-cols-2 items-center gap-x-6 gap-y-10 font-mono text-[11px] md:grid-cols-[1fr_auto_1fr] md:gap-10 md:text-xs">
          <ul className="flex flex-col items-end gap-2 text-right text-mute">
            <li className="mb-2 text-fg">
              {t.offense} <span className="text-accent">{"<-"}</span>
            </li>
            {t.offenseItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <svg
            viewBox="0 0 160 110"
            className="col-span-2 row-start-1 w-44 justify-self-center md:col-span-1 md:row-start-auto md:w-[clamp(7rem,22vw,17rem)]"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="purple-overlap">
                <circle cx="60" cy="55" r="48" />
              </clipPath>
            </defs>
            <circle cx="60" cy="55" r="48" fill="none" stroke="var(--fg)" strokeWidth="0.75" />
            <circle cx="100" cy="55" r="48" fill="none" stroke="var(--fg)" strokeWidth="0.75" />
            <circle cx="100" cy="55" r="48" fill="var(--accent)" clipPath="url(#purple-overlap)" />
            <text
              x="80"
              y="59"
              textAnchor="middle"
              fontSize="9"
              letterSpacing="1.5"
              fill="var(--bg)"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              SOC
            </text>
          </svg>
          <ul className="flex flex-col gap-2 text-mute">
            <li className="mb-2 text-fg">
              <span className="text-accent">{"->"}</span> {t.defense}
            </li>
            {t.defenseItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      <ol className="grid gap-5 md:grid-cols-3">
        {t.blocks.map((block, i) => (
          <Reveal
            as="li"
            key={block.title}
            delay={i * 0.08}
            className="rounded-[1.75rem] border border-line bg-surface p-6 transition-colors hover:border-fg/30 md:p-8"
          >
            <p className="font-mono text-xs text-mute">
              <span className="text-accent">0{i + 1}</span> {block.kicker}
            </p>
            <h3 className="mt-8 font-display text-4xl uppercase md:text-5xl">{block.title}</h3>
            <p className="mt-2 text-sm text-mute">{block.meta}</p>
            <p className="mt-6 leading-relaxed text-fg/85">{block.text}</p>
            {i === 1 && (
              <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                <a
                  href={links.hackthebox}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-3 py-1.5 transition-colors hover:border-accent hover:text-accent"
                >
                  Hack The Box ↗
                </a>
                <a
                  href={links.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-3 py-1.5 transition-colors hover:border-accent hover:text-accent"
                >
                  TryHackMe ↗
                </a>
              </div>
            )}
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12 border-t border-line pt-6 md:mt-16">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-mute">{languages.lede}</h3>
            <ul className="flex flex-wrap gap-2">
              {spokenLanguages.map((language) => (
                <li key={language.code} className="rounded-full border border-line px-3 py-1.5 text-sm text-fg/80">
                  {languages.names[language.code] ?? language.native}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-mute">{interests.lede}</h3>
            <ul className="flex flex-wrap gap-2">
              {interestIds.map((id) => (
                <li key={id} className="rounded-full border border-line px-3 py-1.5 text-sm text-fg/80">
                  {interests.items[id] ?? id}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
