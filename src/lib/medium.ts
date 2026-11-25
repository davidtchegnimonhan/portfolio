import "server-only";
import { LINKS } from "@/content/data";

export type MediumArticle = { title: string; url: string; publishedAt: string };

export const MEDIUM_TAG = "medium";

const decode = (value: string) =>
  value
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();

const tag = (xml: string, name: string) => {
  const match = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1]) : "";
};

/**
 * Articles publiés sur Medium, via le flux RSS public (les 10 derniers). Le flux
 * est relu toutes les heures, et immédiatement depuis le tableau de bord
 * (tag `medium`). S'il est indisponible, la liste est simplement vide.
 */
export async function getMediumArticles(profileUrl = LINKS.medium): Promise<MediumArticle[]> {
  const match = /^https:\/\/medium\.com\/@([a-zA-Z0-9._-]+)\/?$/.exec(profileUrl);
  if (!match) {
    console.error("[medium] URL de profil invalide, flux RSS ignoré.");
    return [];
  }
  const handle = match[1];
  try {
    const response = await fetch(`https://medium.com/feed/@${handle}`, {
      next: { revalidate: 3600, tags: [MEDIUM_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.warn(`[medium] flux RSS indisponible : HTTP ${response.status}`);
      return [];
    }
    const xml = await response.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => ({
        title: tag(item, "title"),
        // Le lien RSS porte un paramètre de suivi, inutile ici.
        url: tag(item, "link").split("?")[0],
        publishedAt: new Date(tag(item, "pubDate")).toISOString(),
      }))
      .filter((article) => article.title && article.url.startsWith("https://medium.com/"));
  } catch (error) {
    console.warn("[medium] impossible de lire le flux RSS :", error);
    return [];
  }
}
