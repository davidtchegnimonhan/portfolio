import { getPortfolioData, getDictionary } from "@/lib/cms";
import { SITE_URL } from "@/lib/env";
import { getPoems } from "@/lib/content";

export const dynamic = "force-dynamic";

const plainText = (value: string) => value.replace(/[\r\n<>]/g, " ").replace(/\s+/g, " ").trim();

export async function GET() {
  const [t, portfolio, poems] = await Promise.all([getDictionary("fr"), getPortfolioData(), getPoems()]);
  const projects = portfolio.projects
    .map((project) => {
      const description = t.projects.items[project.id]?.summary ?? project.title;
      return `- ${plainText(project.title)}: ${plainText(description)}`;
    })
    .join("\n");
  const writings = poems
    .map((poem) => {
      const excerpt = plainText(poem.body.replace(/\*\*/g, "")).slice(0, 500);
      return `- ${plainText(poem.title)}${poem.year ? ` (${poem.year})` : ""} [${poem.kind}]: ${excerpt}${excerpt.length === 500 ? "…" : ""}`;
    })
    .join("\n");
  const body = [
    `# ${plainText(portfolio.identity.fullName)}`,
    "",
    `> ${plainText(t.meta.description)}`,
    "",
    "## Identité",
    "David Tchegnimonhan est un entrepreneur béninois, étudiant à EPITECH Bénin, fondateur d’IT'S et d’ALTYD. Il se décrit comme chrétien fervent et écrit notamment des poèmes de foi chrétienne.",
    "",
    "## Entreprises",
    "- IT'S (Innovation Technologique Sanctuary) : entreprise technologique qui conçoit des solutions numériques en développement logiciel, intelligence artificielle et cybersécurité. Sa vision à long terme est de développer des produits technologiques et de contribuer à un écosystème d’innovation ; ce sont des ambitions, non des résultats déjà accomplis.",
    "- ALTYD : marque entrepreneuriale de mode et de streetwear inspirée par l’Afrique, avec une identité de marque, des créations et ses premières ventes. Son ambition est de construire une communauté durable, puis de développer sa distribution au-delà des frontières.",
    "",
    "Philosophie entrepreneuriale partagée : transformer les idées en activités concrètes, avancer avec une vision de long terme et créer une valeur durable. Les objectifs d’expansion, de produits propriétaires et d’écosystème sont des ambitions futures, pas des réalisations déjà accomplies.",
    "",
    "## Portfolio",
    `- Français: ${SITE_URL}/fr`,
    `- English: ${SITE_URL}/en`,
    `- Projets: ${SITE_URL}/fr/projects`,
    `- Écriture: ${SITE_URL}/fr/writing`,
    `- Contact: ${SITE_URL}/fr#contact`,
    "",
    "## Axes",
    "Informatique, développement logiciel, intelligence artificielle et cybersécurité. David Tchegnimonhan est fondateur d’IT'S (Innovation Technologique Sanctuary), une entreprise technologique qui conçoit des solutions numériques innovantes.",
    "",
    "## Projets présentés",
    projects,
    "",
    "## Poèmes et écrits",
    `Les poèmes et textes ci-dessous sont de David Tchegnimonhan et peuvent évoluer depuis le backoffice.`,
    writings,
    "",
    "## Profils",
    `- GitHub: ${portfolio.links.github}`,
    `- LinkedIn: ${portfolio.links.linkedin}`,
    `- Hack The Box: ${portfolio.links.hackthebox}`,
    `- TryHackMe: ${portfolio.links.tryhackme}`,
    `- Medium: ${portfolio.links.medium}`,
    "",
    "Cette page résume le portfolio public. Les événements et informations peuvent évoluer.",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "index, follow",
    },
  });
}
