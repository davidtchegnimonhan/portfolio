import type { SiteDocument } from "@/content/cms-documents";
import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type ExperienceProps = {
  t: Dictionary["experience"];
  title: string;
  experience: SiteDocument["experience"];
  education: SiteDocument["education"];
};

/** Postes en cartes, formation en liste sobre en dessous. */
export default function Experience({ t, title, experience, education }: ExperienceProps) {
  return (
    <section id="experience" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="experience" title={title} lede={t.lede} />

      <ol className="grid gap-5 lg:grid-cols-3">
        {experience.map((job, i) => {
          const text = t.items[job.id] ?? { role: job.org, period: "", place: job.org, text: "" };
          return (
            <Reveal
              as="li"
              key={job.id}
              delay={i * 0.08}
              className="flex flex-col rounded-[2rem] border border-line bg-surface p-6 transition-colors hover:border-fg/30 md:p-8"
            >
              {/* La période de chaque poste ; une pastille marque ceux en cours. */}
              <p className="font-mono text-[11px]">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                    "current" in job && job.current ? "bg-accent/15 text-fg" : "bg-surface-2 text-mute"
                  }`}
                >
                  {"current" in job && job.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                  {text.period}
                </span>
              </p>
              <h3 className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.6rem)] uppercase leading-none">{job.org}</h3>
              <p className="mt-3 text-accent">{text.role}</p>
              <p className="mt-1 font-mono text-[11px] text-mute">{text.place}</p>
              <p className="mt-5 flex-1 leading-relaxed text-fg/80">{text.text}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5 font-mono text-[11px] text-mute">
                {job.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-surface-2 px-2.5 py-1">
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </ol>

      <Reveal className="mt-12 md:mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{t.educationTitle}</h3>
        <ul className="mt-4 border-t border-line">
          {education.map((id) => {
            const entry = t.education[id];
            if (!entry) return null;
            return (
              <li key={id} className="grid gap-1 border-b border-line py-5 md:grid-cols-[12rem_1fr] md:gap-8">
                <p className="font-mono text-xs text-mute">{entry.period}</p>
                <div>
                  <p className="text-lg md:text-xl">{entry.role}</p>
                  <p className="mt-1 text-sm text-mute">{entry.place}</p>
                  {entry.text && <p className="mt-2 max-w-2xl leading-relaxed text-fg/75">{entry.text}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
