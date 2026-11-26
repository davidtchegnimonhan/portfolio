import "server-only";
import type { CreationCategory } from "@/content/data";
import { FALLBACK_CERTIFICATIONS, FALLBACK_CREATIONS, FALLBACK_EVENTS, FALLBACK_POEMS } from "@/content/fallback";
import { mediaUrl } from "./media";
import { publicClient } from "./supabase";

export type CreationRow = {
  id: string;
  title: string;
  category: CreationCategory;
  year: number | null;
  image_path: string;
  width: number | null;
  height: number | null;
};

export type PoemKind = "poem" | "prose";
export type PoemRow = { id: string; title: string; kind: PoemKind; year: number | null; body: string };

export type CertificationRow = {
  id: string;
  name: string;
  issuer: string;
  issued_on: string | null;
  expires_on: string | null;
  credential_id: string | null;
  verify_url: string | null;
  badge_path: string | null;
  file_path: string | null;
  expired?: boolean;
};

export type EventKind = "hackathon" | "competition" | "community" | "campaign" | "association";

export type EventRow = {
  id: string;
  title: string;
  kind: EventKind;
  year: number | null;
  month: number | null;
  organizer: string | null;
  role_fr: string | null;
  role_en: string | null;
  description_fr: string | null;
  description_en: string | null;
  photo_path: string | null;
  link: string | null;
};

/**
 * Coupe-circuit : après un échec (base injoignable), on sert le contenu de
 * secours pendant une minute plutôt que de réessayer à chaque rendu.
 */
let unreachableUntil = 0;

/**
 * Lecture des contenus publiés. En cas d'absence de configuration ou d'erreur
 * réseau, on rend une liste vide : le site public ne doit jamais tomber
 * parce que la base est indisponible.
 */
async function readPublished<T>(
  table: string,
  columns: string,
  order: { column: string; ascending: boolean }[],
  fallback: T[] = [],
) {
  const supabase = publicClient();
  // Sans base configurée ou joignable, le site affiche le contenu livré avec le code.
  if (!supabase || Date.now() < unreachableUntil) return fallback;
  let query = supabase.from(table).select(columns).eq("published", true);
  for (const { column, ascending } of order) query = query.order(column, { ascending, nullsFirst: false });
  const { data, error } = await query;
  if (error) {
    unreachableUntil = Date.now() + 60_000;
    console.warn(`[content] base injoignable, contenu de secours utilisé pour ${table} :`, error.message);
    return fallback;
  }
  return data as T[];
}

function uniqueBy<T>(rows: T[], keyOf: (row: T) => string) {
  const seen = new Set<string>();
  return rows.filter((row) => {
    const key = keyOf(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const normalize = (value: string | null | undefined) => value?.trim().toLowerCase() ?? "";

export const getCreations = async () =>
  uniqueBy(
    await readPublished<CreationRow>(
      "creations",
      "id,title,category,year,image_path,width,height",
      [
        { column: "position", ascending: true },
        { column: "created_at", ascending: false },
      ],
      FALLBACK_CREATIONS,
    ),
    (row) => JSON.stringify([normalize(row.title), row.category, row.year, normalize(row.image_path)]),
  );

export const getPoems = async () =>
  uniqueBy(
    await readPublished<PoemRow>(
      "poems",
      "id,title,kind,year,body",
      [
        { column: "position", ascending: true },
        { column: "created_at", ascending: false },
      ],
      FALLBACK_POEMS,
    ),
    (row) => JSON.stringify([normalize(row.title), row.kind, row.year, row.body.trim()]),
  );

export const getCertifications = async () => {
  const now = Date.now();
  return uniqueBy(
    await readPublished<CertificationRow>(
      "certifications",
      "id,name,issuer,issued_on,expires_on,credential_id,verify_url,badge_path,file_path",
      [
        { column: "issued_on", ascending: false },
        { column: "position", ascending: true },
        { column: "created_at", ascending: false },
      ],
      FALLBACK_CERTIFICATIONS,
    ),
    (row) =>
      JSON.stringify([
        normalize(row.name),
        normalize(row.issuer),
        row.issued_on,
        normalize(row.credential_id),
      ]),
  ).map((row) => ({
    ...row,
    expired: row.expires_on ? new Date(row.expires_on).getTime() < now : false,
  }));
};

export const getEvents = async () =>
  uniqueBy(
    await readPublished<EventRow>(
      "events",
      "id,title,kind,year,month,organizer,role_fr,role_en,description_fr,description_en,photo_path,link",
      [
        { column: "position", ascending: true },
        { column: "year", ascending: false },
        { column: "created_at", ascending: false },
      ],
      FALLBACK_EVENTS,
    ),
    (row) =>
      JSON.stringify([normalize(row.title), row.kind, row.year, row.month, normalize(row.organizer)]),
  );

/** Créations prêtes pour la galerie : URL publique et ratio réel (4/5 par défaut). */
export async function getGalleryItems() {
  const rows = await getCreations();
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    year: row.year,
    src: mediaUrl(row.image_path)!,
    ratio: row.width && row.height ? `${row.width} / ${row.height}` : "4 / 5",
  }));
}
