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
            ? "Étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau, David Tchegnimonhan travaille sur l’analyse de journaux, la détection et la sécurité des infrastructures. Il construit SOC-Lite comme prototype et se présente en apprentissage, pas comme expert confirmé. Il est fondateur et CEO d’IT'S (Innovation Technologique Sanctuary)."
            : "A computer science student at EPITECH Benin on the Tek3 Networking track, David Tchegnimonhan works on log analysis, detection and infrastructure security. He builds SOC-Lite as a prototype and presents himself as learning, not as an established expert. He is the founder and CEO of IT'S (Innovation Technologique Sanctuary).",
        worksFor: [{ "@id": itsId }, { "@id": altydId }],
        hasOccupation: {
          "@type": "Occupation",
          name:
            lang === "fr"
              ? "Étudiant en informatique, fondateur et CEO d’IT'S"
              : "Computer science student, founder and CEO of IT'S",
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
          "Technology entrepreneurship",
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
            ? "Entreprise technologique fondée par David Tchegnimonhan, qui en est le fondateur et CEO. Ses domaines couvrent le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques."
            : "Technology company founded by David Tchegnimonhan, who is its founder and CEO. Its fields cover software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products.",
        founder: { "@id": personId },
      },
      {
        "@type": "Organization",
        "@id": altydId,
        name: "ALTYD",
        description:
          lang === "fr"
            ? "Marque de streetwear afro-inspirée basée à Cotonou, avec une identité visuelle et des créations."
            : "African-inspired streetwear brand based in Cotonou, with a visual identity and original designs.",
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
