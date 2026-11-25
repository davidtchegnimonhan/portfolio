import type { SiteDocument } from "@/content/cms-documents";
import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type SkillsProps = { t: Dictionary["skills"]; title: string; skills: SiteDocument["skills"]; roadmap: SiteDocument["roadmap"] };

/** Chaque groupe est présenté comme un fichier ouvert : onglet, numéros de ligne, contenu. */
export default function Skills({ t, title, skills, roadmap }: SkillsProps) {
  return (
    <section id="skills" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="skills" title={title} lede={t.lede} />

      <div className="grid gap-5 lg:grid-cols-2">
        {skills.map((group, g) => (
          <Reveal
            key={group.id}
            delay={g * 0.08}
            className={`overflow-hidden rounded-[1.75rem] border border-line bg-surface ${
              group.id === "languages" ? "lg:row-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs">
              <span className="rounded-full bg-surface-2 px-3 py-1 text-fg">{group.file}</span>
              <span className="text-dim">{String(group.items.length).padStart(2, "0")}</span>
            </div>

            <div className="p-5 md:p-7">
              <h3 className="font-display text-3xl uppercase md:text-4xl">{t.groups[group.id] ?? group.id}</h3>

              {group.id === "security" ? (
                <ol className="mt-6 space-y-4 font-mono text-sm">
                  {group.items.map((item, i) => (
                    <li key={item.name} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
                      <span className="select-none text-right text-dim">{i + 1}</span>
                      <span>
                        <span className="text-fg">{item.name}</span>
                        {item.detail && (
                          <span className="mt-1 block text-mute">
                            <span className="text-accent">{"// "}</span>
                            {t.details[item.detail]}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                  <li className="grid grid-cols-[1.5rem_1fr] gap-x-3 pt-2">
                    <span className="select-none text-right text-dim">{group.items.length + 1}</span>
                    <span>
                      <span className="text-mute">{t.roadmap}</span>
                      <span className="mt-3 flex flex-wrap gap-2">
                        {roadmap.map((cert) => (
                          <span key={cert} className="rounded-full border border-dashed border-line px-3 py-1 text-xs text-fg/80">
                            {cert}
                          </span>
                        ))}
                      </span>
                    </span>
                  </li>
                </ol>
              ) : (
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-base transition-colors hover:border-accent md:text-lg"
                    >
                      <span aria-hidden="true" className="font-mono text-xs text-dim transition-colors group-hover:text-accent">
                        &gt;
                      </span>
                      {item.name}
                      {item.tag && <span className="font-mono text-xs text-mute">{item.tag}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
