import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPortfolioData } from "@/lib/cms";
import { getPortfolioProjects } from "@/lib/github-projects";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.sections.projects,
    description: t.projects.pageLede,
    alternates: {
      canonical: `/${lang}/projects`,
      languages: { fr: "/fr/projects", en: "/en/projects", "x-default": "/fr/projects" },
    },
    openGraph: {
      type: "website",
      title: t.sections.projects,
      description: t.projects.pageLede,
      url: `/${lang}/projects`,
    },
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [t, portfolio] = await Promise.all([getDictionary(lang), getPortfolioData()]);
  const projects = await getPortfolioProjects(portfolio.projects);

  return (
    <main>
      <PageHeader
        lang={lang}
        path="projects"
        title={t.sections.projects}
        lede={t.projects.pageLede}
        backLabel={t.ui.backHome}
      />
      <div className="px-5 pb-28 md:px-10 md:pb-40 lg:px-16">
        <ProjectsExplorer lang={lang} t={t.projects} ui={t.ui} projects={projects} />
      </div>
    </main>
  );
}
