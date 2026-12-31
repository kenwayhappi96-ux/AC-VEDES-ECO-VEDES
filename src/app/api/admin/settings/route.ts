import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  fetchSiteSettings,
  getSupabaseAdmin,
} from "@/lib/supabase-server";

export async function GET() {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  const settings = await fetchSiteSettings();
  return NextResponse.json({ settings }, { headers: noStore });
}

export async function PUT(req: Request) {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  if (!(await validateCsrfRequest(req))) {
    return NextResponse.json({ error: "Jeton CSRF invalide." }, { status: 403, headers: noStore });
  }

  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503, headers: noStore });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400, headers: noStore });
  }

  const clean = (key: string, max = 200) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

  const payload = {
    id: "main",
    president_name: clean("presidentName", 160),
    president_role: clean("presidentRole", 160),
    phone_eco: clean("phoneEco", 60),
    phone_president: clean("phonePresident", 100),
    email: clean("email", 160),
    merchant_code: clean("merchantCode", 40),
    slogan: clean("slogan", 200),
    households_total: clean("householdsTotal", 60),
    households_paying: clean("householdsPaying", 60),
    agents_count: clean("agentsCount", 60),
    updated_at: new Date().toISOString(),
  };

  if (!payload.president_name || !payload.email) {
    return NextResponse.json({ error: "Champs requis manquants." }, { status: 400, headers: noStore });
  }

  const { error } = await sb.from("site_settings").upsert(payload, { onConflict: "id" });
  if (error) {
    return NextResponse.json({ error: "Impossible d'enregistrer les paramètres." }, { status: 500, headers: noStore });
  }

  const settings = await fetchSiteSettings();
  return NextResponse.json({ settings }, { headers: noStore });
}
