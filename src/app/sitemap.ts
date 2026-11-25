import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";

const publicPages = ["", "/projects", "/creations", "/writing", "/privacy"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((page) =>
    (["fr", "en"] as const).map((lang) => ({
      url: `${SITE_URL}/${lang}${page}`,
      changeFrequency: page === "" ? "weekly" as const : "monthly" as const,
      priority: page === "" ? 1 : 0.7,
      alternates: {
        languages: {
          fr: `${SITE_URL}/fr${page}`,
          en: `${SITE_URL}/en${page}`,
          "x-default": `${SITE_URL}/fr${page}`,
        },
      },
    })),
  );
}
