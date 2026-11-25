import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { serverEnv } from "./env";
import { recordSecurityEvent } from "./security-log";
import { sessionClient } from "./supabase";

/** Utilisateur connecté s'il fait partie d'ADMIN_EMAILS, sinon `null`. */
export async function getAdmin() {
  const supabase = await sessionClient();
  let user;
  try {
    const result = await supabase.auth.getUser();
    if (result.error) {
      if (result.error.name !== "AuthSessionMissingError") {
        console.error("[admin] Supabase session lookup failed:", result.error.message);
      }
      return null;
    }
    user = result.data.user;
  } catch (error) {
    console.error("[admin] Supabase session lookup failed:", error);
    return null;
  }
  const email = user?.email?.toLowerCase();
  if (!user || !email || !serverEnv().adminEmails.includes(email)) return null;
  let assurance;
  try {
    const result = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (result.error) {
      console.error("[admin] MFA assurance lookup failed:", result.error.message);
      return null;
    }
    assurance = result.data;
  } catch (error) {
    console.error("[admin] MFA assurance lookup failed:", error);
    return null;
  }
  if (assurance.currentLevel !== "aal2") return null;
  return { id: user.id, email };
}

/** À appeler en tête de chaque page et de chaque action du tableau de bord. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) {
    const requestHeaders = await headers();
    const requestedPath = requestHeaders.get("next-url") ?? "/admin";
    try {
      await recordSecurityEvent(
        {
          eventType: "admin_access_denied",
          method: "OTHER",
          path: requestedPath.startsWith("/admin") ? requestedPath : "/admin",
        },
        requestHeaders,
      );
    } catch (error) {
      console.error("[security-log] Admin access denial could not be recorded:", error);
    }
    redirect("/admin/login");
  }
  return admin;
}
