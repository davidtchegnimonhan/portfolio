import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectCardData } from "@/content/data";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type ProjectsPreviewProps = { lang: Locale; t: Dictionary["projects"]; title: string; projects: ProjectCardData[] };

/** Sur l'accueil : une sélection, et l'accès à l'espace Projets complet. */
export default function ProjectsPreview({ lang, t, title, projects }: ProjectsPreviewProps) {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHead id="projects" title={title} lede={t.lede} />

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i * 0.08} className={i === 1 ? "lg:translate-y-12" : undefined}>
            <ProjectCard project={project} projects={projects} lang={lang} t={t} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16 flex justify-center lg:mt-28">
        <SeeAllLink href={`/${lang}/projects`} label={t.seeAll} count={projects.length} />
      </Reveal>
    </section>
  );
}

export function SeeAllLink({ href, label, count }: { href: string; label: string; count?: number }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-4 rounded-full border border-line bg-surface py-2 pl-6 pr-2 text-lg transition-colors hover:border-accent"
    >
      {label}
      {count !== undefined && <span className="font-mono text-xs text-mute">[{String(count).padStart(2, "0")}]</span>}
      <span className="grid h-11 w-11 place-items-center rounded-full bg-fg text-bg transition-colors group-hover:bg-accent">
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
      </span>
    </Link>
  );
}
