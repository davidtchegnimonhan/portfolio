import { sectionNumber, SECTIONS, type SectionId } from "@/content/data";
import Reveal from "./Reveal";

type SectionHeadProps = {
  id: SectionId;
  title: string;
  lede?: string;
};

/**
 * En-tête de section : une ligne de terminal qui « entre » dans la section,
 * puis le nom de la section, tel quel.
 */
export default function SectionHead({ id, title, lede }: SectionHeadProps) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal className="flex items-center justify-between gap-4 font-mono text-xs text-mute">
        <p>
          <span className="text-accent">~/david</span>
          <span className="mx-2 text-dim">$</span>
          cd {id}
        </p>
        <p className="text-dim">
          {sectionNumber(id)} / {String(SECTIONS.length).padStart(2, "0")}
        </p>
      </Reveal>
      <div className="mt-6 grid items-end gap-6 md:grid-cols-12">
        <Reveal delay={0.06} className="md:col-span-8">
          <h2 className="font-display text-[clamp(3.2rem,10vw,9rem)] uppercase leading-[0.95]">
            {title}
          </h2>
        </Reveal>
        {lede && (
          <Reveal delay={0.12} className="md:col-span-4 md:pb-3">
            <p className="max-w-sm text-base leading-relaxed text-mute md:ml-auto md:text-right">{lede}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
