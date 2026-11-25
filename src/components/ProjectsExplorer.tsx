"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectCardData, ProjectCategory } from "@/content/data";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import FilterPills from "./FilterPills";
import ProjectCard from "./ProjectCard";

type ProjectsExplorerProps = {
  lang: Locale;
  t: Dictionary["projects"];
  ui: Dictionary["ui"];
  projects: ProjectCardData[];
};

const CATEGORIES: ProjectCategory[] = ["professional", "personal", "epitech"];

/** Espace Projets : les deux catégories, chacune sous son bandeau, filtrables. */
export default function ProjectsExplorer({ lang, t, ui, projects }: ProjectsExplorerProps) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = CATEGORIES.filter((category) => filter === "all" || filter === category);

  return (
    <>
      <div className="sticky top-20 z-30 -mx-2 mb-14 w-fit rounded-full bg-bg/80 p-2 backdrop-blur-xl md:top-24">
        <FilterPills
          label={ui.filter}
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: ui.all, count: projects.length },
            ...CATEGORIES.map((category) => ({
              value: category,
              label: t.groups[category].label,
              count: projects.filter((project) => project.category === category).length,
            })),
          ]}
        />
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {visible.map((category, g) => {
          const items = projects.filter((project) => project.category === category);
          return (
            <motion.section
              key={category}
              aria-labelledby={`group-${category}`}
              className={g > 0 ? "mt-24 md:mt-32" : undefined}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="font-mono text-xs text-accent">
                    ./{category}/ <span className="text-dim">[{String(items.length).padStart(2, "0")}]</span>
                  </p>
                  <h2 id={`group-${category}`} className="mt-3 font-display text-[clamp(2.2rem,5vw,4rem)] uppercase leading-none">
                    {t.groups[category].label}
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-mute md:text-right">{t.groups[category].lede}</p>
              </div>

              <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {items.map((project) => (
                  <li key={project.id}>
                    <ProjectCard project={project} projects={projects} lang={lang} t={t} />
                  </li>
                ))}
              </ul>
            </motion.section>
          );
        })}
      </AnimatePresence>
    </>
  );
}
