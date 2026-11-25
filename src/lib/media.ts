// Lu directement ici : ce module est aussi importé côté navigateur (aperçus du tableau de bord).
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

export const MEDIA_BUCKET = "media";

/**
 * Un chemin qui commence par « / » désigne un fichier statique du site
 * (`public/`), une adresse https un document en ligne ; sinon c'est un objet
 * du stockage Supabase, servi publiquement.
 */
export const isStoredPath = (path: string) => !path.startsWith("/") && !path.startsWith("https://");

export function mediaUrl(path: string | null | undefined) {
  if (!path) return null;
  if (!isStoredPath(path)) return path;
  return `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}
