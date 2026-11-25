import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import InlineScript from "@/components/InlineScript";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import { hasLocale, LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPortfolioData } from "@/lib/cms";
import { SITE_URL } from "@/lib/env";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
// latin-ext : nécessaire pour « Fɔ̀ngbè ».
const inter = Inter({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

/**
 * Posé avant le premier rendu, pour éviter un flash du mauvais thème :
 * choix enregistré, sinon préférence du système.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const [t, portfolio] = await Promise.all([getDictionary(lang), getPortfolioData()]);
  const title = t.meta.title;
  const description = t.meta.description;
  const profileName = portfolio.identity.fullName;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${profileName}` },
    description,
    keywords: t.meta.keywords,
    authors: [{ name: profileName, url: SITE_URL }],
    creator: profileName,
    alternates: {
      canonical: `/${lang}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
    openGraph: {
      type: "profile",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
      url: `/${lang}`,
      siteName: "David Tchegnimonhan",
      title,
      description,
      images: [{ url: "/david-portrait.jpg", alt: "David Tchegnimonhan" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/david-portrait.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
    { media: "(prefers-color-scheme: light)", color: "#f3ede2" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [t, portfolio, nonce] = await Promise.all([
    getDictionary(lang),
    getPortfolioData(),
    headers().then((items) => items.get("x-nonce") ?? undefined),
  ]);
  const { identity, links } = portfolio;
  const personId = `${SITE_URL}/#person`;
  const itsId = `${SITE_URL}/#its`;
  const altydId = `${SITE_URL}/#altyd`;
  const profile = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        name: t.meta.title,
        url: `${SITE_URL}/${lang}`,
        inLanguage: lang,
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: identity.fullName,
        url: SITE_URL,
        image: `${SITE_URL}/david-portrait.jpg`,
        jobTitle: t.hero.heading,
        description:
          lang === "fr"
            ? "Entrepreneur béninois, fondateur d’IT'S et d’ALTYD, chrétien fervent et auteur de poèmes de foi. Étudiant à EPITECH Bénin, il s’intéresse au développement logiciel, à l’intelligence artificielle et à la cybersécurité."
            : "Beninese entrepreneur, founder of IT'S and ALTYD, devoted Christian and writer of faith-inspired poetry. An EPITECH Benin student interested in software development, artificial intelligence and cybersecurity.",
        worksFor: [{ "@id": itsId }, { "@id": altydId }],
        hasOccupation: {
          "@type": "Occupation",
          name: lang === "fr" ? "Entrepreneur et étudiant en informatique" : "Entrepreneur and computer science student",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "EPITECH Bénin",
          sameAs: "https://www.epitech.eu/",
        },
        knowsAbout: [
          "Computer science",
          "Software development",
          "Artificial intelligence",
          "Cybersecurity",
          "Security operations center",
          "SIEM",
          "Log analysis",
          "Computer networks",
          "Entrepreneurship",
          "Christian poetry",
          "African-inspired streetwear",
        ],
        sameAs: [links.github, links.linkedin, links.hackthebox, links.tryhackme, links.medium],
      },
      {
        "@type": "Organization",
        "@id": itsId,
        name: "IT'S",
        alternateName: "Innovation Technologique Sanctuary",
        description:
          lang === "fr"
            ? "Entreprise technologique fondée par David Tchegnimonhan. IT'S conçoit des solutions numériques en développement logiciel, intelligence artificielle et cybersécurité. Son ambition à long terme est de développer des technologies et un écosystème d’innovation."
            : "Technology company founded by David Tchegnimonhan. IT'S designs digital solutions in software development, artificial intelligence and cybersecurity, with a long-term ambition to develop technology products and an innovation ecosystem.",
        founder: { "@id": personId },
      },
      {
        "@type": "Organization",
        "@id": altydId,
        name: "ALTYD",
        description:
          lang === "fr"
            ? "Marque entrepreneuriale de mode et de streetwear inspirée par l’Afrique, fondée par David Tchegnimonhan. Son ambition est de construire une identité de marque forte et une communauté, puis de développer sa distribution au-delà des frontières."
            : "African-inspired fashion and streetwear venture founded by David Tchegnimonhan. Its ambition is to build a distinctive brand and community, then expand distribution beyond its home market.",
        founder: { "@id": personId },
      },
    ],
  };

  return (
    <html
      lang={lang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${anton.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <InlineScript html={themeScript} nonce={nonce} />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <SmoothScroll>
          <Nav lang={lang} sections={t.sections} ui={t.ui} identity={identity} navItems={portfolio.navItems} />
          {children}
          <Footer lang={lang} t={t} identity={identity} />
        </SmoothScroll>
      </body>
    </html>
  );
}
