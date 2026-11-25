import {
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  INTEREST_IDS,
  LINKS,
  NAV_ITEMS,
  PROJECTS,
  ROADMAP,
  SKILLS,
  SPOKEN_LANGUAGES,
} from "@/content/data";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";
import { CV, CV_CONTACT } from "@/content/cv";

export const SITE_DOCUMENT = {
  identity: IDENTITY,
  links: LINKS,
  navItems: NAV_ITEMS,
  skills: SKILLS,
  roadmap: ROADMAP,
  spokenLanguages: SPOKEN_LANGUAGES,
  experience: EXPERIENCE,
  education: EDUCATION,
  projects: PROJECTS,
  interests: INTEREST_IDS,
};
export type SiteDocument = typeof SITE_DOCUMENT;

export const CMS_DOCUMENTS = {
  site_data: SITE_DOCUMENT,
  dictionary_fr: fr,
  dictionary_en: en,
  cv_contact: CV_CONTACT,
  cv_fr: CV.fr,
  cv_en: CV.en,
};

export type CmsDocumentKey = keyof typeof CMS_DOCUMENTS;

function isSafeUrl(key: string, value: string) {
  if (key === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!["href", "article", "link", "verify_url", "verifyUrl", "github", "linkedin", "hackthebox", "tryhackme", "medium"].includes(key)) return true;
  return value.startsWith("https://") || (["href"].includes(key) && value.startsWith("/") && !value.startsWith("//"));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesShape<T>(value: unknown, template: T, key = ""): value is T {
  if (typeof template === "string") {
    if (typeof value !== "string" || value.length > 20_000) return false;
    if (["email", "href", "article", "link", "verify_url", "verifyUrl", "github", "linkedin", "hackthebox", "tryhackme", "medium"].includes(key)) {
      return isSafeUrl(key, value);
    }
    if (key === "medium" && !/^https:\/\/medium\.com\/@[a-zA-Z0-9._-]+\/?$/.test(value)) return false;
    if (key === "visual") return ["soc", "shop", "company", "password", "zappy", "map", "dashboard", "platform"].includes(value);
    if (key === "category") return ["personal", "professional", "epitech", "flyers", "posters", "social", "branding", "other"].includes(value);
    if (key === "id" && ["security", "languages", "tools", "design"].includes(value)) return true;
    if (key === "detail") return ["siem", "pentest", "ctf"].includes(value);
    if (key === "id" && ["about", "experience", "skills", "projects", "creations", "writing", "certifications", "contact"].includes(value)) return true;
    if (key === "id") return /^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
    return true;
  }
  if (typeof template === "number") return typeof value === "number" && Number.isFinite(value);
  if (typeof template === "boolean") return typeof value === "boolean";
  if (template === null) return value === null || typeof value === "string";

  if (Array.isArray(template)) {
    return Array.isArray(value) &&
      value.length <= 100 &&
      value.every((item) => template.length === 0 || template.some((shape) => matchesShape(item, shape)));
  }

  if (isRecord(template)) {
    if (!isRecord(value)) return false;
    const candidate = value;
    const shape = template;
    if (Object.keys(candidate).length > 500) return false;
    for (const [key, expected] of Object.entries(shape)) {
      if (!(key in candidate) || !matchesShape(candidate[key], expected, key)) return false;
    }
    const examples = Object.values(shape);
    for (const [key, entry] of Object.entries(candidate)) {
      if (["__proto__", "prototype", "constructor"].includes(key)) return false;
      if (key in shape) continue;
      if (!examples.some((example) => matchesShape(entry, example, key))) return false;
    }
    return true;
  }

  return false;
}

export function parseCmsDocument<K extends CmsDocumentKey>(key: K, input: unknown): (typeof CMS_DOCUMENTS)[K] | null {
  const serialized = JSON.stringify(input);
  if (typeof serialized !== "string" || serialized.length > 500_000 || !matchesShape(input, CMS_DOCUMENTS[key])) return null;
  return input;
}

export function isCmsDocumentKey(value: string): value is CmsDocumentKey {
  return value in CMS_DOCUMENTS;
}
