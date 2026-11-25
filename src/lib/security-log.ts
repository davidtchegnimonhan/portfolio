import "server-only";
import { createCipheriv, createDecipheriv, createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import { isSupabaseConfigured, serverEnv } from "@/lib/env";
import { serviceClient } from "@/lib/supabase";

export type SecurityEventType =
  | "request_observed"
  | "probe_suspected"
  | "admin_login_failed"
  | "admin_login_succeeded"
  | "admin_access_denied"
  | "admin_action"
  | "contact_rejected"
  | "contact_received";

type SecurityEvent = {
  eventType: SecurityEventType;
  method: string;
  path: string;
  status?: number | null;
};

type RequestHeaders = Pick<Headers, "get">;

function encryptionKey() {
  const configured = serverEnv().securityLogEncryptionKey;
  if (!/^[\da-f]{64}$/i.test(configured)) {
    throw new Error("SECURITY_LOG_ENCRYPTION_KEY must be 32 random bytes encoded as 64 hexadecimal characters.");
  }
  return Buffer.from(configured, "hex");
}

export function trustedClientIp(headers: RequestHeaders) {
  if (process.env.VERCEL !== "1") return null;
  const value = headers.get("x-real-ip")?.trim() ?? "";
  return isIP(value) ? value : null;
}

function normalizeIp(ip: string) {
  if (!isIP(ip)) return null;
  const hostname = new URL(`http://${ip.includes(":") ? `[${ip}]` : ip}`).hostname;
  return hostname.replace(/^\[|\]$/g, "");
}

export function hashIpForBlocking(ip: string) {
  const normalized = normalizeIp(ip);
  const salt = serverEnv().ipHashSalt;
  if (!normalized || !/^[\da-f]{64}$/i.test(salt)) {
    throw new Error("A valid IP address and IP_HASH_SALT are required for IP blocking.");
  }
  return createHmac("sha256", Buffer.from(salt, "hex")).update(`ip-ban:${normalized}`).digest("hex");
}

export function encryptIpForStorage(ip: string) {
  const normalized = normalizeIp(ip);
  if (!normalized) throw new Error("A valid IP address is required.");
  return encryptIp(normalized, encryptionKey());
}

function encryptIp(ip: string, key: Buffer) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(ip, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString("base64url")).join(".");
}

export async function findActiveIpBan(ip: string) {
  const ipHash = hashIpForBlocking(ip);
  const { data, error } = await serviceClient()
    .from("ip_bans")
    .select("id,reason,expires_at")
    .eq("ip_hash", ipHash)
    .is("revoked_at", null)
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .order("created_at", { ascending: false })
    .limit(10);
  if (error) throw new Error(`IP ban lookup failed: ${error.message}`);
  return data.find((ban) => !ban.expires_at || Date.parse(ban.expires_at) > Date.now()) ?? null;
}

export function decryptIp(envelope: string) {
  const [iv, tag, encrypted] = envelope.split(".").map((part) => Buffer.from(part, "base64url"));
  if (!iv || !tag || !encrypted || iv.length !== 12 || tag.length !== 16) {
    throw new Error("Invalid encrypted IP record.");
  }
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}

function normalizePath(path: string) {
  const pathname = new URL(path, "https://portfolio.invalid").pathname;
  return pathname.slice(0, 500) || "/";
}

function normalizeReferrer(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`.slice(0, 512);
  } catch {
    return null;
  }
}

export async function recordSecurityEvent(event: SecurityEvent, headers: RequestHeaders) {
  if (!isSupabaseConfigured) return;

  const ip = trustedClientIp(headers);
  const configuredKey = serverEnv().securityLogEncryptionKey;
  const key = ip && /^[\da-f]{64}$/i.test(configuredKey) ? Buffer.from(configuredKey, "hex") : null;
  if (ip && !key) {
    console.error("[security-log] IP logging is disabled. Configure SECURITY_LOG_ENCRYPTION_KEY.");
  }
  const country = process.env.VERCEL === "1" ? headers.get("x-vercel-ip-country")?.toUpperCase() ?? null : null;
  const countryCode = country && /^[A-Z]{2}$/.test(country) ? country : null;
  const method = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"].includes(event.method)
    ? event.method
    : "OTHER";
  const { error } = await serviceClient().from("security_events").insert({
    event_type: event.eventType,
    method,
    path: normalizePath(event.path),
    status: event.status ?? null,
    ip_encrypted: ip && key ? encryptIp(ip, key) : null,
    ip_hash: ip && key ? createHmac("sha256", key).update(ip).digest("hex") : null,
    country: countryCode,
    user_agent: headers.get("user-agent")?.slice(0, 512) ?? null,
    referrer: normalizeReferrer(headers.get("referer")),
  });
  if (error) throw new Error(`Security event could not be stored: ${error.message}`);
}
