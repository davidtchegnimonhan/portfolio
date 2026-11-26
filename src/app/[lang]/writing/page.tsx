import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Writing from "@/components/Writing";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPoems } from "@/lib/content";
import { getMediumArticles } from "@/lib/medium";
import { getPortfolioData } from "@/lib/cms";
import { SITE_URL } from "@/lib/env";

export async function generateMetadata({ params }: PageProps<"/[lang]/writing">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
    const description =
      lang === "fr"
        ? "Poèmes chrétiens, textes et articles de David Tchegnimonhan, étudiant en informatique à EPITECH Bénin et fondateur et CEO d’IT'S."
        : "Christian poems, writing and articles by David Tchegnimonhan, computer science student at EPITECH Benin and founder and CEO of IT'S.";
  return {
    title: t.sections.writing,
    description,
    keywords: [
      ...t.meta.keywords,
      ...(lang === "fr"
        ? ["poèmes chrétiens", "poète béninois", "écrits de David Tchegnimonhan"]
        : ["Christian poems", "Beninese poet", "David Tchegnimonhan writing"]),
    ],
    alternates: {
      canonical: `/${lang}/writing`,
      languages: { fr: "/fr/writing", en: "/en/writing", "x-default": "/fr/writing" },
    },
    openGraph: {
      type: "website",
      title: t.sections.writing,
      description,
      url: `/${lang}/writing`,
    },
  };
}

export default async function WritingPage({ params }: PageProps<"/[lang]/writing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [t, portfolio, poems, requestHeaders] = await Promise.all([
    getDictionary(lang),
    getPortfolioData(),
    getPoems(),
    headers(),
  ]);
  const articles = await getMediumArticles(portfolio.links.medium);
  const personId = `${SITE_URL}/#person`;
  const writingSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.sections.writing,
    url: `${SITE_URL}/${lang}/writing`,
    inLanguage: lang,
    about: { "@id": personId },
    hasPart: poems.map((poem) => ({
      "@type": poem.kind === "poem" ? "Poem" : "CreativeWork",
      "@id": `${SITE_URL}/${lang}/writing#poem-tab-${encodeURIComponent(poem.id)}`,
      name: poem.title,
      text: poem.body.replace(/\*\*/g, ""),
      inLanguage: "fr",
      author: { "@id": personId },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        nonce={requestHeaders.get("x-nonce") ?? undefined}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(writingSchema).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        lang={lang}
        path="writing"
        title={t.sections.writing}
        lede={t.writing.lede}
        backLabel={t.ui.backHome}
      />
      <Writing lang={lang} poems={poems} articles={articles} t={t.writing} mediumUrl={portfolio.links.medium} />
    </main>
  );
}
