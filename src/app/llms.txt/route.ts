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
    "David Tchegnimonhan est étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau. Il construit SOC-Lite, un prototype d’analyse de journaux et de détection de force brute, et apprend la sécurité défensive, le SOC et la sécurité des infrastructures. Il est fondateur et CEO d’IT'S (Innovation Technologique Sanctuary).",
    "",
    "## Entreprises",
    "- IT'S (Innovation Technologique Sanctuary) : entreprise technologique fondée par David Tchegnimonhan, qui en est le fondateur et CEO. Ses domaines couvrent le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques.",
    "- ALTYD : marque de streetwear afro-inspirée basée à Cotonou, avec une identité visuelle et des créations.",
    "",
    "Approche : comprendre les systèmes, construire des solutions, sécuriser les infrastructures. Les projets sont présentés avec leur état réel : prototype, travail en cours, initiative entrepreneuriale ou notes d’apprentissage.",
    "",
    "## Portfolio",
    `- Français: ${SITE_URL}/fr`,
    `- English: ${SITE_URL}/en`,
    `- Projets: ${SITE_URL}/fr/projects`,
    `- Écriture: ${SITE_URL}/fr/writing`,
    `- Contact: ${SITE_URL}/fr#contact`,
    "",
    "## Axes",
    "Comprendre les systèmes, construire des solutions, sécuriser les infrastructures. Développement logiciel, réseau, analyse de journaux, SOC, cybersécurité défensive et entrepreneuriat technologique. David Tchegnimonhan est fondateur et CEO d’IT'S (Innovation Technologique Sanctuary).",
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
