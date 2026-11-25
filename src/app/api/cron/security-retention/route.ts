import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { serviceClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function hasValidSecret(request: NextRequest) {
  const expected = process.env.CRON_SECRET;
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!expected || expected.length < 32) return false;
  const expectedBytes = Buffer.from(expected);
  const providedBytes = Buffer.from(provided);
  return expectedBytes.length === providedBytes.length && timingSafeEqual(expectedBytes, providedBytes);
}

export async function GET(request: NextRequest) {
  if (!hasValidSecret(request)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const supabase = serviceClient();
  const events = await supabase.from("security_events").delete().lt("created_at", cutoff).select("id");
  if (events.error) {
    console.error("[security-retention] Purge des événements impossible :", events.error.message);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  const revokedBans = await supabase.from("ip_bans").delete().lt("revoked_at", cutoff).select("id");
  if (revokedBans.error) {
    console.error("[security-retention] Purge des blocages levés impossible :", revokedBans.error.message);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  const expiredBans = await supabase.from("ip_bans").delete().lt("expires_at", cutoff).select("id");
  if (expiredBans.error) {
    console.error("[security-retention] Purge des blocages expirés impossible :", expiredBans.error.message);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  return NextResponse.json({
    ok: true,
    deletedEvents: events.data?.length ?? 0,
    deletedIpBans: (revokedBans.data?.length ?? 0) + (expiredBans.data?.length ?? 0),
  });
}
