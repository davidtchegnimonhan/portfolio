import { ArrowUpRight } from "lucide-react";
import type { ProjectCardData } from "@/content/data";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import ProjectVisual from "./ProjectVisual";

type ProjectCardProps = {
  project: ProjectCardData;
  projects: ProjectCardData[];
  lang: Locale;
  t: Dictionary["projects"];
};

export default function ProjectCard({ project, projects, lang, t }: ProjectCardProps) {
  const repo = project.githubUrl ?? project.href;
  const article = project.article;
  const href = project.deploymentUrl ?? repo ?? article;
  const text = Object.entries(t.items).find(([id]) => id === project.id)?.[1];
  const kind = text?.kind ?? t.groups[project.category].label;
  const summary = project.description ?? text?.summary ?? project.title;
  // Repère court : P01, P02… pour les projets personnels, E01… pour Epitech (ou le code du module).
  const rank = projects.filter((p) => p.category === project.category).findIndex((p) => p.id === project.id) + 1;
  const prefix = { personal: "P", professional: "W", epitech: "E" }[project.category];
  const code = "code" in project ? project.code : `${prefix}${String(rank).padStart(2, "0")}`;

  return (
    <a
      href={href ?? `/${lang}#contact`}
      {...(href && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex h-full flex-col rounded-[2rem] border border-line bg-surface p-2.5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-fg/30"
    >
      <div className="dot-grid relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-bg">
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
          <ProjectVisual kind={project.visual} />
        </div>
        <span className="absolute left-3 top-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-full border border-line bg-bg/80 px-2.5 py-1 text-mute backdrop-blur-sm">{code}</span>
          {project.featured && project.category === "personal" && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-bg">{t.highlight}</span>
          )}
        </span>
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-6 md:px-5">
        <p className="font-mono text-xs text-mute">{kind}</p>
        <h3 className="mt-2 font-display text-[clamp(2.1rem,3.4vw,3rem)] uppercase leading-none">{project.title}</h3>
        <p className="mt-4 flex-1 leading-relaxed text-fg/80">{summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5 font-mono text-[11px] text-mute">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full bg-surface-2 px-2.5 py-1">
                {tech}
              </li>
            ))}
          </ul>
          <span className="font-mono text-[11px] text-fg/70 transition-colors group-hover:text-accent">
            {project.deploymentUrl ? t.deployed : repo ? t.repo : article ? t.article : t.onRequest}
          </span>
        </div>
      </div>
    </a>
  );
}
