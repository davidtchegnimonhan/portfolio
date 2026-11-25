import { createHmac } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { serverEnv } from "@/lib/env";
import { recordSecurityEvent, trustedClientIp } from "@/lib/security-log";
import { serviceClient } from "@/lib/supabase";

const LIMITS = { name: 120, email: 254, subject: 200, body: 5000 };
const MAX_PER_WINDOW = 3;
const WINDOW_MINUTES = 15;
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  locale?: unknown;
  /** Champ piège, invisible pour un humain : rempli, c'est un robot. */
  website?: unknown;
  /** Horodatage d'ouverture du formulaire : un envoi en moins de 2 s est suspect. */
  startedAt?: unknown;
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

async function readJsonPayload(request: NextRequest): Promise<unknown> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) throw new RangeError("Request body too large.");
  if (!request.body) throw new Error("Request body is missing.");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request body too large.");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
}

function isPayload(value: unknown): value is Payload {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: NextRequest) {
  const rejected = (error: string, status = 400) => {
    void recordSecurityEvent({ eventType: "contact_rejected", method: "POST", path: "/api/contact", status }, request.headers)
      .catch((logError) => console.error("[security-log] Contact rejection could not be recorded:", logError));
    return fail(error, status);
  };
  // Le formulaire n'est accepté que depuis le site lui-même.
  const origin = request.headers.get("origin");
  let validOrigin = false;
  try {
    validOrigin = Boolean(origin && new URL(origin).origin === request.nextUrl.origin);
  } catch {
    validOrigin = false;
  }
  if (!validOrigin) return rejected("origin", 403);

  let body: unknown;
  try {
    body = await readJsonPayload(request);
  } catch (error) {
    return rejected("invalid", error instanceof RangeError ? 413 : 400);
  }
  if (!isPayload(body)) return rejected("invalid");
  const payload = body;

  // Robot détecté : on répond comme si tout allait bien, sans rien enregistrer.
  const startedAt = Number(payload.startedAt);
  if (text(payload.website) || (Number.isFinite(startedAt) && Date.now() - startedAt < 2000)) {
    void recordSecurityEvent({ eventType: "probe_suspected", method: "POST", path: "/api/contact", status: 200 }, request.headers)
      .catch((error) => console.error("[security-log] Suspected spam could not be recorded:", error));
    return NextResponse.json({ ok: true });
  }

  const message = {
    name: text(payload.name),
    email: text(payload.email).toLowerCase(),
    subject: text(payload.subject) || null,
    body: text(payload.message),
    locale: payload.locale === "en" ? "en" : "fr",
  };

  if (!message.name || message.name.length > LIMITS.name) return rejected("name");
  if (!EMAIL_PATTERN.test(message.email) || message.email.length > LIMITS.email) return rejected("email");
  if ((message.subject?.length ?? 0) > LIMITS.subject) return rejected("subject");
  if (message.body.length < 10 || message.body.length > LIMITS.body) return rejected("message");

  let supabase;
  try {
    supabase = serviceClient();
  } catch (error) {
    console.error("[contact]", error);
    return rejected("unavailable", 503);
  }

  const salt = serverEnv().ipHashSalt;
  if (!/^[\da-f]{64}$/i.test(salt)) {
    console.error("[contact] IP_HASH_SALT must be 32 random bytes encoded as 64 hexadecimal characters.");
    return rejected("unavailable", 503);
  }
  // Limite atomique par visiteur, avec une empreinte HMAC à clé aléatoire.
  const ip = trustedClientIp(request.headers) ?? "unknown";
  const ipHash = createHmac("sha256", Buffer.from(salt, "hex")).update(`contact:${ip}`).digest("hex");
  const { data: allowed, error: limitError } = await supabase.rpc("consume_contact_rate_limit", {
    p_ip_hash: ipHash,
    p_limit: MAX_PER_WINDOW,
    p_window_seconds: WINDOW_MINUTES * 60,
  });
  if (limitError) {
    console.error("[contact] vérification de limite impossible :", limitError.message);
    return rejected("unavailable", 503);
  }
  if (!allowed) return rejected("rate", 429);

  const { error } = await supabase
    .from("messages")
    .insert({ ...message, ip_hash: ipHash });
  if (error) {
    console.error("[contact] enregistrement impossible :", error.message);
    return rejected("unavailable", 503);
  }

  try {
    await recordSecurityEvent({ eventType: "contact_received", method: "POST", path: "/api/contact", status: 200 }, request.headers);
  } catch (logError) {
    console.error("[security-log] Contact event could not be recorded:", logError);
  }

  return NextResponse.json({ ok: true });
}
