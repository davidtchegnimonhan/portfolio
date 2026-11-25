import "server-only";
import { cache } from "react";
import { CMS_DOCUMENTS, parseCmsDocument, type CmsDocumentKey, type SiteDocument } from "@/content/cms-documents";
import type { Cv } from "@/content/cv";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { publicClient } from "@/lib/supabase";

const publicDocument = cache(async <K extends CmsDocumentKey>(key: K): Promise<(typeof CMS_DOCUMENTS)[K]> => {
  const supabase = publicClient();
  if (!supabase) return CMS_DOCUMENTS[key];

  const { data, error } = await supabase.from("site_documents").select("content").eq("document_key", key).maybeSingle();
  if (error) {
    console.warn(`[cms] Document ${key} indisponible, contenu livré avec le code utilisé :`, error.message);
    return CMS_DOCUMENTS[key];
  }
  if (!data) return CMS_DOCUMENTS[key];

  const validated = parseCmsDocument(key, data.content);
  if (!validated) {
    console.error(`[cms] Document ${key} invalide, contenu livré avec le code utilisé.`);
    return CMS_DOCUMENTS[key];
  }
  return validated;
});

export const getDictionary = cache(async (locale: Locale): Promise<Dictionary> =>
  publicDocument(locale === "fr" ? "dictionary_fr" : "dictionary_en"),
);

export const getPortfolioData = cache(async (): Promise<SiteDocument> => publicDocument("site_data"));

export const getCv = cache(async (locale: Locale): Promise<Cv> => publicDocument(locale === "fr" ? "cv_fr" : "cv_en"));
export const getCvContact = cache(async () => publicDocument("cv_contact"));
