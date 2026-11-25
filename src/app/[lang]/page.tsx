import Link from "next/link";
import { notFound } from "next/navigation";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import CreationGallery from "@/components/CreationGallery";
import Events from "@/components/Events";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import ProjectsPreview, { SeeAllLink } from "@/components/ProjectsPreview";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Skills from "@/components/Skills";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPortfolioData } from "@/lib/cms";
import { getCertifications, getEvents, getGalleryItems } from "@/lib/content";
import { getPortfolioProjects } from "@/lib/github-projects";

/** Filet de sécurité : le tableau de bord invalide aussi la page à chaque modification. */
export const revalidate = 3600;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [t, portfolio] = await Promise.all([getDictionary(lang), getPortfolioData()]);

  const [creations, events, certifications, projects] = await Promise.all([
    getGalleryItems(),
    getEvents(),
    getCertifications(),
    getPortfolioProjects(portfolio.projects),
  ]);

  return (
    <main>
      <Hero lang={lang} t={t.hero} ui={t.ui} identity={portfolio.identity} />
      <About
        t={t.about}
        interests={t.interests}
        languages={t.languages}
        interestIds={portfolio.interests}
        spokenLanguages={portfolio.spokenLanguages}
        links={portfolio.links}
        title={t.sections.about}
      />
      <Experience
        t={t.experience}
        title={t.sections.experience}
        experience={portfolio.experience}
        education={portfolio.education}
      />
      <Skills t={t.skills} title={t.sections.skills} skills={portfolio.skills} roadmap={portfolio.roadmap} />
      <ProjectsPreview lang={lang} t={t.projects} title={t.sections.projects} projects={projects} />

      <section id="creations" className="px-5 py-24 md:px-10 md:py-32 lg:px-16">
        <SectionHead id="creations" title={t.sections.creations} lede={t.creations.lede} />
        <CreationGallery items={creations} t={t.creations} ui={t.ui} limit={3} />
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:mt-12">
          <SeeAllLink href={`/${lang}/creations`} label={t.creations.seeAll} count={creations.length} />
          <Link
            href={`/${lang}/writing`}
            className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-accent"
          >
            {t.writing.seeAll}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      <Events lang={lang} events={events} t={t.events} title={t.sections.events} />
      <Certifications
        lang={lang}
        certifications={certifications}
        t={t.certifications}
        title={t.sections.certifications}
        roadmap={portfolio.roadmap}
      />
      <Contact lang={lang} t={t.contact} ui={t.ui} title={t.sections.contact} links={portfolio.links} />
    </main>
  );
}
