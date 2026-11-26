"use server";

import { createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { isCmsDocumentKey, parseCmsDocument } from "@/content/cms-documents";
import { serverEnv } from "@/lib/env";
import { isStoredPath, MEDIA_BUCKET } from "@/lib/media";
import { isMailerConfigured, sendReply } from "@/lib/mailer";
import { MEDIUM_TAG } from "@/lib/medium";
import {
  encryptIpForStorage,
  hashIpForBlocking,
  recordSecurityEvent,
  trustedClientIp,
} from "@/lib/security-log";
import { serviceClient, sessionClient } from "@/lib/supabase";
import { headers } from "next/headers";

/**
 * React 19 réinitialise un formulaire après son action. En cas d'erreur, les
 * valeurs saisies (`values`, `email`) sont renvoyées pour être réaffichées.
 */
export type ActionState = { ok?: boolean; error?: string; email?: string; values?: Record<string, string> };

const str = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
};
const optional = (form: FormData, key: string) => str(form, key) || null;
const int = (form: FormData, key: string) => {
  const value = Number.parseInt(str(form, key), 10);
  return Number.isFinite(value) ? value : null;
};
const bool = (form: FormData, key: string) => form.get(key) === "on";

/** Échec d'une action de formulaire : message et valeurs saisies. */
const failure = (form: FormData, error: string): ActionState => ({
  error,
  values: Object.fromEntries(
    [...form.entries()].filter((entry): entry is [string, string] => typeof entry[1] === "string"),
  ),
});

/** Tout changement de contenu doit se voir sur le site public (FR et EN). */
function refreshPublicSite() {
  revalidatePath("/[lang]", "layout");
}

async function auditAdminAction(path: string) {
  try {
    await recordSecurityEvent({ eventType: "admin_action", method: "POST", path, status: 200 }, await headers());
  } catch (error) {
    console.error("[security-log] Admin action could not be recorded:", error);
  }
}

const banDurations = {
  "1h": 60 * 60 * 1000,
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
} as const;

async function createIpBan(ip: string, reason: string, duration: string): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!isIP(ip)) return { error: "Adresse IPv4 ou IPv6 invalide." };
  if (reason.length < 3 || reason.length > 300) return { error: "Le motif doit contenir entre 3 et 300 caractères." };
  if (duration !== "permanent" && !Object.hasOwn(banDurations, duration)) return { error: "Durée de blocage invalide." };

  let ipHash: string;
  let ipEncrypted: string;
  try {
    ipHash = hashIpForBlocking(ip);
    ipEncrypted = encryptIpForStorage(ip);
  } catch (error) {
    console.error("[security] IP ban could not be prepared:", error);
    return { error: "Blocage indisponible : configure IP_HASH_SALT et SECURITY_LOG_ENCRYPTION_KEY." };
  }

  const expiresAt = duration === "permanent" ? null : new Date(Date.now() + banDurations[duration as keyof typeof banDurations]).toISOString();
  const { error } = await serviceClient().from("ip_bans").insert({
    ip_hash: ipHash,
    ip_encrypted: ipEncrypted,
    reason,
    created_by: admin.id,
    expires_at: expiresAt,
  });
  if (error) {
    console.error("[security] IP ban could not be stored:", error.message);
    return { error: "Le blocage n’a pas pu être enregistré. Vérifie que la migration IP bans est appliquée." };
  }

  await auditAdminAction("/admin/actions/security/ip-ban");
  revalidatePath("/admin/security");
  return { ok: true };
}

export async function banIp(_state: ActionState, form: FormData): Promise<ActionState> {
  return createIpBan(str(form, "ip"), str(form, "reason"), str(form, "duration"));
}

export async function banIpFromEvent(ip: string): Promise<ActionState> {
  return createIpBan(ip, "Blocage temporaire depuis le centre SOC", "24h");
}

export async function revokeIpBan(id: string): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) return { error: "Identifiant de blocage invalide." };
  const { data, error } = await serviceClient()
    .from("ip_bans")
    .update({ revoked_by: admin.id, revoked_at: new Date().toISOString() })
    .eq("id", id)
    .is("revoked_at", null)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("[security] IP ban revocation failed:", error.message);
    return { error: "Impossible de lever le blocage IP." };
  }
  if (!data) return { error: "Ce blocage est déjà levé ou introuvable." };
  await auditAdminAction("/admin/actions/security/ip-unban");
  revalidatePath("/admin/security");
  return { ok: true };
}

/** Supprime un fichier du stockage, sauf s'il s'agit d'un fichier statique du site ou d'un lien externe. */
async function removeStored(paths: (string | null | undefined)[]) {
  const stored = paths.filter((path): path is string => Boolean(path && isStoredPath(path)));
  if (stored.length) await serviceClient().storage.from(MEDIA_BUCKET).remove(stored);
}

// ---------------------------------------------------------------------------
// Session
// ---------------------------------------------------------------------------

export async function signIn(_state: ActionState, form: FormData): Promise<ActionState> {
  const email = str(form, "email").toLowerCase();
  const password = str(form, "password");
  const code = str(form, "code");
  const requestHeaders = await headers();
  const salt = serverEnv().ipHashSalt;
  if (!/^[\da-f]{64}$/i.test(salt)) {
    console.error("[admin] IP_HASH_SALT must be configured before admin sign-in.");
    return { error: "Connexion momentanément indisponible.", email };
  }
  const ip = trustedClientIp(requestHeaders) ?? "unknown";
  const ipHash = createHmac("sha256", Buffer.from(salt, "hex")).update(`admin-login:${ip}`).digest("hex");
  let rateLimit;
  try {
    rateLimit = await serviceClient().rpc("consume_contact_rate_limit", {
      p_ip_hash: ipHash,
      p_limit: 5,
      p_window_seconds: 15 * 60,
    });
  } catch (error) {
    console.error("[admin] limite de connexion indisponible :", error);
    return { error: "Connexion momentanément indisponible.", email };
  }
  if (rateLimit.error) {
    console.error("[admin] limite de connexion indisponible :", rateLimit.error.message);
    return { error: "Connexion momentanément indisponible.", email };
  }
  if (!rateLimit.data) {
    try {
      await recordSecurityEvent(
        { eventType: "admin_login_failed", method: "POST", path: "/admin/login", status: 429 },
        requestHeaders,
      );
    } catch (logError) {
      console.error("[security-log] Rate-limited login could not be recorded:", logError);
    }
    return { error: "Trop de tentatives. Réessaie dans 15 minutes.", email };
  }
  const supabase = await sessionClient();
  let signInError;
  try {
    ({ error: signInError } = await supabase.auth.signInWithPassword({ email, password }));
  } catch (error) {
    console.error("[admin] Supabase sign-in request failed:", error);
    return { error: "Service de connexion indisponible. Réessaie.", email };
  }
  // Même message dans tous les cas : ne pas révéler quelles adresses existent.
  if (signInError || !serverEnv().adminEmails.includes(email)) {
    if (!signInError) {
      try {
        await supabase.auth.signOut();
      } catch (error) {
        console.error("[admin] Supabase sign-out request failed:", error);
      }
    }
    try {
      await recordSecurityEvent({ eventType: "admin_login_failed", method: "POST", path: "/admin/login", status: 401 }, requestHeaders);
    } catch (logError) {
      console.error("[security-log] Failed login could not be recorded:", logError);
    }
    return { error: "Identifiants incorrects.", email };
  }
  let factors;
  try {
    const result = await supabase.auth.mfa.listFactors();
    if (result.error) {
      console.error("[admin] facteurs MFA indisponibles :", result.error.message);
      return { error: "Vérification à deux facteurs indisponible.", email };
    }
    factors = result.data;
  } catch (error) {
    console.error("[admin] facteurs MFA indisponibles :", error);
    return { error: "Vérification à deux facteurs indisponible.", email };
  }
  const factor = factors.totp[0];
  if (!factor) redirect("/admin/mfa-setup");
  if (!/^\d{6}$/.test(code)) return { error: "Saisis le code à 6 chiffres de ton application d’authentification.", email };

  let challenge;
  try {
    const result = await supabase.auth.mfa.challenge({ factorId: factor.id });
    if (result.error) {
      console.error("[admin] défi MFA impossible :", result.error.message);
      return { error: "Vérification à deux facteurs impossible. Réessaie.", email };
    }
    challenge = result.data;
  } catch (error) {
    console.error("[admin] défi MFA impossible :", error);
    return { error: "Vérification à deux facteurs impossible. Réessaie.", email };
  }
  let verifyError;
  try {
    ({ error: verifyError } = await supabase.auth.mfa.verify({
      factorId: factor.id,
      challengeId: challenge.id,
      code,
    }));
  } catch (error) {
    console.error("[admin] vérification MFA impossible :", error);
    return { error: "Vérification à deux facteurs impossible. Réessaie.", email };
  }
  if (verifyError) {
    try {
      await recordSecurityEvent({ eventType: "admin_login_failed", method: "POST", path: "/admin/login", status: 401 }, requestHeaders);
    } catch (logError) {
      console.error("[security-log] Failed MFA challenge could not be recorded:", logError);
    }
    return { error: "Identifiants incorrects.", email };
  }
  let assurance;
  try {
    const result = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (result.error) {
      console.error("[admin] niveau AAL2 non obtenu :", result.error.message);
      return { error: "La vérification à deux facteurs n’a pas abouti.", email };
    }
    assurance = result.data;
  } catch (error) {
    console.error("[admin] niveau AAL2 non obtenu :", error);
    return { error: "La vérification à deux facteurs n’a pas abouti.", email };
  }
  if (assurance.currentLevel !== "aal2") {
    console.error("[admin] niveau AAL2 non obtenu : niveau insuffisant");
    return { error: "La vérification à deux facteurs n’a pas abouti.", email };
  }
  try {
    await recordSecurityEvent({ eventType: "admin_login_succeeded", method: "POST", path: "/admin/login", status: 200 }, requestHeaders);
  } catch (logError) {
    console.error("[security-log] Successful login could not be recorded:", logError);
  }
  redirect("/admin");
}

export type MfaSetupState = ActionState & { factorId?: string; qrCode?: string; secret?: string };

async function authorizedAal1Session() {
  const supabase = await sessionClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user?.email || !serverEnv().adminEmails.includes(user.email.toLowerCase())) redirect("/admin/login");
  return { supabase, user };
}

export async function beginMfaEnrollment(): Promise<MfaSetupState> {
  const { supabase } = await authorizedAal1Session();
  const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
  if (factorsError) return { error: "Impossible de charger les facteurs MFA." };
  if (factors.totp.length) redirect("/admin/login");

  for (const factor of factors.all.filter((item) => item.factor_type === "totp" && item.status === "unverified")) {
    const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
    if (error) {
      console.error("[admin] ancien facteur MFA non supprimé :", error.message);
      return { error: "Une inscription MFA interrompue n’a pas pu être remplacée. Contacte l’administrateur." };
    }
  }

  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "Portfolio admin" });
  if (error) {
    console.error("[admin] inscription MFA impossible :", error.message);
    return { error: "Impossible de créer le facteur MFA. Vérifie la configuration Supabase Auth." };
  }
  return { factorId: data.id, qrCode: data.totp.qr_code, secret: data.totp.secret };
}

export async function verifyMfaEnrollment(_state: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await authorizedAal1Session();
  const factorId = str(form, "factor_id");
  const code = str(form, "code");
  if (!/^[0-9a-f-]{36}$/i.test(factorId) || !/^\d{6}$/.test(code)) {
    return failure(form, "Le code doit contenir 6 chiffres.");
  }
  const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId });
  if (challengeError) return failure(form, "Impossible de vérifier le code. Recommence l’inscription.");
  const { error } = await supabase.auth.mfa.verify({ factorId, challengeId: challenge.id, code });
  if (error) return failure(form, "Code incorrect. Vérifie l’heure de ton application et réessaie.");
  const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (assuranceError || assurance.currentLevel !== "aal2") {
    console.error("[admin] inscription MFA terminée sans AAL2 :", assuranceError?.message ?? "niveau insuffisant");
    return failure(form, "Le facteur est validé mais le niveau de sécurité n’a pas été élevé.");
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Téléversement : URL signée à usage unique, le navigateur envoie directement
// le fichier au stockage (pas de limite de taille des fonctions serveur).
// ---------------------------------------------------------------------------

const UPLOAD_FOLDERS = ["creations", "certifications", "events"] as const;
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "application/pdf": "pdf",
};

export async function createUploadUrl(folder: string, contentType: string) {
  await requireAdmin();
  const extension = ALLOWED_TYPES[contentType];
  if (!(UPLOAD_FOLDERS as readonly string[]).includes(folder) || !extension) {
    return { error: "Type de fichier non autorisé (JPEG, PNG, WebP, AVIF ou PDF)." };
  }
  const path = `${folder}/${new Date().getFullYear()}/${randomUUID()}.${extension}`;
  const { data, error } = await serviceClient().storage.from(MEDIA_BUCKET).createSignedUploadUrl(path);
  if (error) return { error: error.message };
  return { path: data.path, token: data.token };
}

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

const STATUSES = ["new", "read", "replied", "archived"] as const;

export async function setMessageStatus(id: string, status: string) {
  await requireAdmin();
  if (!(STATUSES as readonly string[]).includes(status)) return;
  const { error } = await serviceClient().from("messages").update({ status }).eq("id", id);
  if (error) throw new Error(`Mise à jour du message impossible : ${error.message}`);
  await auditAdminAction("/admin/actions/messages/status");
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  const { error } = await serviceClient().from("messages").delete().eq("id", id);
  if (error) throw new Error(`Suppression du message impossible : ${error.message}`);
  await auditAdminAction("/admin/actions/messages/delete");
  revalidatePath("/admin", "layout");
  redirect("/admin/messages");
}

export async function replyToMessage(_state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(form, "message_id");
  const subject = str(form, "subject");
  const body = str(form, "body");
  if (!id) return failure(form, "Message introuvable.");
  if (!body) return failure(form, "La réponse est vide.");
  if (!isMailerConfigured()) {
    return failure(form, "L’envoi d’e-mails n’est pas configuré (SMTP_USER et SMTP_PASS).");
  }

  const supabase = serviceClient();
  const { data: message } = await supabase.from("messages").select("name,email,subject,body").eq("id", id).single();
  if (!message) return failure(form, "Message introuvable.");

  try {
    await sendReply(message, subject || `Re: ${message.subject || "Votre message"}`, body, message.body);
  } catch (error) {
    console.error("[admin] réponse non envoyée :", error);
    return failure(form, "L’e-mail n’a pas pu être envoyé. Vérifiez la configuration SMTP.");
  }

  const { error: replyError } = await supabase.from("message_replies").insert({ message_id: id, body });
  if (replyError) {
    console.error("[admin] réponse envoyée mais archive impossible :", replyError.message);
    return failure(form, "Réponse envoyée, mais son archivage a échoué. Vérifiez le message avant de réessayer.");
  }
  const { error: statusError } = await supabase.from("messages").update({ status: "replied" }).eq("id", id);
  if (statusError) {
    console.error("[admin] réponse envoyée mais statut non actualisé :", statusError.message);
    return failure(form, "Réponse envoyée, mais le statut n’a pas pu être actualisé.");
  }
  await auditAdminAction("/admin/actions/messages/reply");
  revalidatePath("/admin", "layout");
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Contenus
// ---------------------------------------------------------------------------

type Table = "creations" | "poems" | "certifications" | "events";

async function save(form: FormData, table: Table, id: string, values: Record<string, unknown>, back: string): Promise<ActionState> {
  const supabase = serviceClient();

  // En modification, les fichiers remplacés ou retirés sont supprimés du stockage après l'enregistrement.
  const columns = FILE_COLUMNS[table];
  let previous: Record<string, string | null> | null = null;
  if (id && columns.length) {
    const { data } = await supabase.from(table).select(columns.join(",")).eq("id", id).single();
    previous = data as unknown as Record<string, string | null> | null;
  }

  const { error } = id
    ? await supabase.from(table).update(values).eq("id", id)
    : await supabase.from(table).insert(values);
  if (error) return failure(form, error.message);

  await auditAdminAction(`/admin/actions/${table}/save`);
  if (previous) await removeStored(columns.map((column) => (previous[column] !== values[column] ? previous[column] : null)));
  refreshPublicSite();
  revalidatePath(back);
  redirect(`${back}?saved=1`);
}

export async function saveCreation(_state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const imagePath = str(form, "image_path");
  if (!str(form, "title")) return failure(form, "Le titre est obligatoire.");
  if (!imagePath) return failure(form, "Ajoutez une image.");
  return save(
    form,
    "creations",
    str(form, "id"),
    {
      title: str(form, "title"),
      category: str(form, "category"),
      year: int(form, "year"),
      image_path: imagePath,
      width: int(form, "width"),
      height: int(form, "height"),
      position: int(form, "position") ?? 0,
      published: bool(form, "published"),
    },
    "/admin/creations",
  );
}

export async function savePoem(_state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  if (!str(form, "title") || !str(form, "body")) return failure(form, "Le titre et le texte sont obligatoires.");
  return save(
    form,
    "poems",
    str(form, "id"),
    {
      title: str(form, "title"),
      kind: str(form, "kind") === "prose" ? "prose" : "poem",
      year: int(form, "year"),
      // Normalise les fins de ligne, garde les lignes vides entre strophes.
      body: str(form, "body").replace(/\r\n/g, "\n"),
      position: int(form, "position") ?? 0,
      published: bool(form, "published"),
    },
    "/admin/poems",
  );
}

export async function saveCertification(_state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  if (!str(form, "name") || !str(form, "issuer")) return failure(form, "Le nom et l’organisme sont obligatoires.");
  const verifyUrl = optional(form, "verify_url");
  if (verifyUrl && !verifyUrl.startsWith("https://")) return failure(form, "Le lien de vérification doit commencer par https://");
  return save(
    form,
    "certifications",
    str(form, "id"),
    {
      name: str(form, "name"),
      issuer: str(form, "issuer"),
      issued_on: optional(form, "issued_on"),
      expires_on: optional(form, "expires_on"),
      credential_id: optional(form, "credential_id"),
      verify_url: verifyUrl,
      badge_path: optional(form, "badge_path"),
      file_path: optional(form, "file_path"),
      position: int(form, "position") ?? 0,
      published: bool(form, "published"),
    },
    "/admin/certifications",
  );
}

export async function saveEvent(_state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  if (!str(form, "title")) return failure(form, "Le titre est obligatoire.");
  return save(
    form,
    "events",
    str(form, "id"),
    {
      title: str(form, "title"),
      kind: str(form, "kind"),
      year: int(form, "year"),
      month: int(form, "month"),
      organizer: optional(form, "organizer"),
      role_fr: optional(form, "role_fr"),
      role_en: optional(form, "role_en"),
      description_fr: optional(form, "description_fr"),
      description_en: optional(form, "description_en"),
      photo_path: optional(form, "photo_path"),
      link: optional(form, "link"),
      position: int(form, "position") ?? 0,
      published: bool(form, "published"),
    },
    "/admin/events",
  );
}

const FILE_COLUMNS: Record<Table, string[]> = {
  creations: ["image_path"],
  poems: [],
  certifications: ["badge_path", "file_path"],
  events: ["photo_path"],
};

export async function deleteItem(table: Table, id: string) {
  await requireAdmin();
  const supabase = serviceClient();
  const columns = FILE_COLUMNS[table];
  if (columns.length) {
    const { data } = await supabase.from(table).select(columns.join(",")).eq("id", id).single();
    if (data) await removeStored(columns.map((column) => (data as unknown as Record<string, string | null>)[column]));
  }
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error(`Suppression impossible dans ${table} : ${error.message}`);
  await auditAdminAction(`/admin/actions/${table}/delete`);
  refreshPublicSite();
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}

export async function togglePublished(table: Table, id: string, published: boolean) {
  await requireAdmin();
  const { error } = await serviceClient().from(table).update({ published }).eq("id", id);
  if (error) throw new Error(`Modification de publication impossible dans ${table} : ${error.message}`);
  await auditAdminAction(`/admin/actions/${table}/publish`);
  refreshPublicSite();
  revalidatePath(`/admin/${table}`);
}

/** Relit tout de suite le flux Medium, sans attendre l'actualisation horaire. */
export async function refreshMedium() {
  await requireAdmin();
  revalidateTag(MEDIUM_TAG, { expire: 0 });
  refreshPublicSite();
}

export async function saveSiteDocument(_state: ActionState, form: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const key = str(form, "document_key");
  if (!isCmsDocumentKey(key)) return failure(form, "Document inconnu.");

  const source = str(form, "content");
  if (source.length > 500_000) return failure(form, "Le document dépasse la taille maximale de 500 Ko.");

  let value: unknown;
  try {
    value = JSON.parse(source);
  } catch {
    return failure(form, "JSON invalide. Vérifiez les virgules, guillemets et accolades.");
  }
  const content = parseCmsDocument(key, value);
  if (!content) return failure(form, "Structure invalide ou URL non sécurisée. Aucun changement n’a été enregistré.");

  const { error } = await serviceClient().from("site_documents").upsert({
    document_key: key,
    content,
    updated_by: admin.id,
    updated_at: new Date().toISOString(),
  });
  if (error) {
    console.error("[admin] document CMS non enregistré :", error.message);
    return failure(form, "Enregistrement impossible. Vérifiez que la migration du CMS a été appliquée.");
  }

  await auditAdminAction("/admin/actions/site_documents/save");
  refreshPublicSite();
  for (const locale of ["fr", "en"]) {
    revalidatePath(`/${locale}/projects`);
    revalidatePath(`/${locale}/creations`);
    revalidatePath(`/${locale}/writing`);
  }
  revalidatePath("/admin/content");
  return { ok: true };
}
