import Image from "next/image";
import { ArrowUpRight, BadgeCheck, FileText } from "lucide-react";
import type { SiteDocument } from "@/content/cms-documents";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { CertificationRow } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type CertificationsProps = {
  lang: Locale;
  certifications: CertificationRow[];
  t: Dictionary["certifications"];
  title: string;
  roadmap: SiteDocument["roadmap"];
};

const formatDate = (value: string, lang: Locale) =>
  new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));

export default function Certifications({ lang, certifications, t, title, roadmap }: CertificationsProps) {
  return (
    <section id="certifications" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="certifications" title={title} lede={t.lede} />

      {certifications.length === 0 ? (
        <p className="rounded-[1.75rem] border border-dashed border-line px-6 py-16 text-center font-mono text-sm text-mute">
          {t.empty}
        </p>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {certifications.map((certification, i) => {
            const badge = mediaUrl(certification.badge_path);
            const file = mediaUrl(certification.file_path);
            return (
              <Reveal
                as="li"
                key={certification.id}
                delay={i * 0.06}
                className="flex flex-col gap-6 rounded-[2rem] border border-line bg-surface p-6 transition-colors hover:border-fg/30 sm:flex-row md:p-8"
              >
                <div className="relative grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-full bg-bg">
                  {badge ? (
                    <Image src={badge} alt="" fill sizes="112px" className="object-contain p-3" />
                  ) : (
                    <BadgeCheck className="h-10 w-10 text-accent" strokeWidth={1.25} />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="font-mono text-xs text-accent">{certification.issuer}</p>
                  <h3 className="mt-2 text-2xl leading-tight md:text-[1.7rem]">{certification.name}</h3>
                  {certification.expired && certification.expires_on && (
                    <p className="mt-2 font-mono text-[11px] text-accent">
                      {t.expired} · {formatDate(certification.expires_on, lang)}
                    </p>
                  )}
                  <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-[11px] text-mute">
                    {certification.issued_on && (
                      <>
                        <dt>{t.issued}</dt>
                        <dd className="text-fg/80">{formatDate(certification.issued_on, lang)}</dd>
                      </>
                    )}
                    {certification.expires_on && (
                      <>
                        <dt>{t.expires}</dt>
                        <dd className="text-fg/80">{formatDate(certification.expires_on, lang)}</dd>
                      </>
                    )}
                    {certification.credential_id && (
                      <>
                        <dt>{t.credential}</dt>
                        <dd className="truncate text-fg/80">{certification.credential_id}</dd>
                      </>
                    )}
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                    {certification.verify_url && (
                      <a
                        href={certification.verify_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 text-bg transition-colors hover:bg-accent"
                      >
                        {t.verify} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                    {file && (
                      <a
                        href={file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 transition-colors hover:border-accent hover:text-accent"
                      >
                        <FileText className="h-3.5 w-3.5" strokeWidth={1.5} /> {t.certificate}
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      )}

      <Reveal className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-mute">
        <span>{t.roadmap}</span>
        {roadmap.map((cert) => (
          <span key={cert} className="rounded-full border border-dashed border-line px-3 py-1 text-fg/80">
            {cert}
          </span>
        ))}
      </Reveal>
    </section>
  );
}
