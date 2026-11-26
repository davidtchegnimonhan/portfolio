import { randomUUID } from "node:crypto";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/config";
import { isSupabaseConfigured, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";
import { findActiveIpBan, recordSecurityEvent, trustedClientIp, type SecurityEventType } from "@/lib/security-log";

const probePatterns = [
  /(?:^|\/)\.env(?:\.|\/|$)/i,
  /\/(?:wp-admin|wp-login\.php|phpmyadmin|cgi-bin|\.git|xmlrpc\.php)(?:\/|$)/i,
  /(?:^|\/)\.\.(?:\/|%2f)/i,
];

/** Choisit la langue d'après le navigateur : anglais si demandé avant le français. */
function preferredLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  const match = ranked.find(({ lang }) => (LOCALES as readonly string[]).includes(lang));
  return match?.lang ?? DEFAULT_LOCALE;
}

/** Rafraîchit la session Supabase du tableau de bord (cookies) avant le rendu. */
async function refreshAdminSession(request: NextRequest, forwardedHeaders: Headers) {
  let requestHeaders = forwardedHeaders;
  let response = NextResponse.next({ request: { headers: requestHeaders } });
  if (!isSupabaseConfigured) return response;

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        requestHeaders = new Headers(forwardedHeaders);
        requestHeaders.set(
          "cookie",
          request.cookies.getAll().map(({ name, value }) => `${name}=${value}`).join("; "),
        );
        response = NextResponse.next({ request: { headers: requestHeaders } });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  try {
    await supabase.auth.getUser();
  } catch (error) {
    console.error("[proxy] Supabase session refresh failed:", error);
  }
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const nonce = Buffer.from(randomUUID()).toString("base64");
  const production = process.env.NODE_ENV === "production";
  const supabaseOrigin = isSupabaseConfigured ? new URL(SUPABASE_URL).origin : null;
  const supabaseWebSocketOrigin = supabaseOrigin?.replace(/^https:/, "wss:").replace(/^http:/, "ws:");
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${production ? "" : " 'unsafe-eval'"}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${supabaseOrigin ? ` ${supabaseOrigin}` : ""}`,
    "font-src 'self' data:",
    `connect-src 'self'${supabaseOrigin ? ` ${supabaseOrigin}` : ""}${supabaseWebSocketOrigin ? ` ${supabaseWebSocketOrigin}` : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "worker-src 'self' blob:",
    ...(production ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
  const forwardedHeaders = new Headers(request.headers);
  forwardedHeaders.set("x-nonce", nonce);
  forwardedHeaders.set("Content-Security-Policy", policy);

  const isPrefetch = request.headers.has("next-router-prefetch") || request.headers.get("purpose") === "prefetch";
  const clientIp = trustedClientIp(request.headers);
  if (!isPrefetch && clientIp) {
    try {
      const ban = await findActiveIpBan(clientIp);
      if (ban) {
        try {
          await recordSecurityEvent(
            { eventType: "request_observed", method: request.method, path: pathname, status: 403 },
            request.headers,
          );
        } catch (error) {
          console.error("[security-log] Blocked request could not be recorded:", error);
        }
        return new NextResponse("Access denied.", {
          status: 403,
          headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Security-Policy": policy },
        });
      }
    } catch (error) {
      console.error("[security] IP ban check failed; request was allowed:", error);
    }
  }

  if (!isPrefetch) {
    const eventType: SecurityEventType = probePatterns.some((pattern) => pattern.test(pathname))
      ? "probe_suspected"
      : "request_observed";
    try {
      await recordSecurityEvent({ eventType, method: request.method, path: pathname }, request.headers);
    } catch (error) {
      console.error("[security-log] Request event could not be recorded:", error);
    }
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const response = await refreshAdminSession(request, forwardedHeaders);
    response.headers.set("Content-Security-Policy", policy);
    return response;
  }

  const hasLocale = LOCALES.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  const isNonLocalizedEndpoint =
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    ["/robots.txt", "/sitemap.xml", "/llms.txt"].includes(pathname);
  if (hasLocale || isNonLocalizedEndpoint) {
    const response = NextResponse.next({ request: { headers: forwardedHeaders } });
    response.headers.set("Content-Security-Policy", policy);
    return response;
  }

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(request.nextUrl);
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next|.*\\.(?:png|jpe?g|webp|avif|gif|ico|svg|css|js|map|woff2?|ttf|eot)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
