import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CreationGallery from "@/components/CreationGallery";
import PageHeader from "@/components/PageHeader";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getGalleryItems } from "@/lib/content";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/creations">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.sections.creations,
    description: t.creations.pageLede,
    alternates: {
      canonical: `/${lang}/creations`,
      languages: { fr: "/fr/creations", en: "/en/creations", "x-default": "/fr/creations" },
    },
    openGraph: {
      type: "website",
      title: t.sections.creations,
      description: t.creations.pageLede,
      url: `/${lang}/creations`,
    },
  };
}

export default async function CreationsPage({ params }: PageProps<"/[lang]/creations">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const creations = await getGalleryItems();

  return (
    <main>
      <PageHeader
        lang={lang}
        path="creations"
        title={t.sections.creations}
        lede={t.creations.pageLede}
        backLabel={t.ui.backHome}
      />
      <div className="px-5 pb-28 md:px-10 md:pb-40 lg:px-16">
        <CreationGallery items={creations} t={t.creations} ui={t.ui} />
      </div>
    </main>
  );
}
