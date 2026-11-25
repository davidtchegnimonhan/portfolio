import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { isSupabaseConfigured, serverEnv, SUPABASE_ANON_KEY, SUPABASE_URL } from "./env";

/**
 * Client public (clé anon, sans session) : lecture des contenus publiés.
 * Utilisable au build et dans les pages statiques. `null` si non configuré.
 */
export function publicClient() {
  if (!isSupabaseConfigured) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
    // Une base injoignable ne doit ni bloquer le build ni ralentir une page :
    // au-delà de 6 secondes, on rend le contenu de secours.
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(6000) }) },
  });
}

/** Client lié à la session du visiteur (cookies) : sert à savoir qui est connecté. */
export async function sessionClient() {
  const cookieStore = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (toSet) => {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Appelé depuis un composant serveur : les cookies sont rafraîchis par le proxy.
        }
      },
    },
  });
}

/**
 * Client service_role : contourne RLS. Uniquement après `requireAdmin()`,
 * ou pour l'insertion d'un message de contact validé côté serveur.
 */
export function serviceClient() {
  const { serviceRoleKey } = serverEnv();
  if (!isSupabaseConfigured || !serviceRoleKey) {
    throw new Error("Supabase n'est pas configuré (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).");
  }
  return createClient(SUPABASE_URL, serviceRoleKey, { auth: { persistSession: false } });
}
