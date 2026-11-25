/**
 * Variables d'environnement, lues à un seul endroit.
 * Voir `.env.example` pour la liste complète et leur rôle.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://davidtchegnimonhan.vercel.app").replace(/\/$/, "");

export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "")
  .trim()
  .replace(/\/rest\/v1\/?$/i, "")
  .replace(/\/+$/, "");
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * Le site public reste fonctionnel (contenu de secours) tant que Supabase n'est
 * pas configuré. Une URL restée au format du modèle (`xxxx…`) compte comme non
 * configurée : sans cela, chaque page attendrait une adresse qui n'existe pas.
 */
export const isSupabaseConfigured =
  /^https:\/\/[a-z0-9-]+\.supabase\.(co|in)$/.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 20 && !SUPABASE_URL.includes("xxxx");

/** Réservé au serveur : ne jamais l'importer depuis un composant client. */
export function serverEnv() {
  return {
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
    adminEmails: (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
    smtp: {
      host: process.env.SMTP_HOST ?? "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT ?? 465),
      user: process.env.SMTP_USER ?? "",
      pass: process.env.SMTP_PASS ?? "",
      from: process.env.SMTP_FROM ?? "David Tchegnimonhan <davidtchegnimonhan@gmail.com>",
    },
    ipHashSalt: process.env.IP_HASH_SALT ?? "",
    securityLogEncryptionKey: process.env.SECURITY_LOG_ENCRYPTION_KEY ?? "",
  };
}
