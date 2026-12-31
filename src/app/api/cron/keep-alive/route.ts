import { NextResponse } from "next/server";
import { getSupabasePublic } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const sb = getSupabasePublic();
  if (!sb) {
    return NextResponse.json({ ok: true, mode: "static" });
  }
  const { error } = await sb.from("site_settings").select("id").limit(1);
  return NextResponse.json(
    { ok: !error, timestamp: new Date().toISOString() },
    { status: error ? 500 : 200, headers: { "Cache-Control": "no-store" } }
  );
}
