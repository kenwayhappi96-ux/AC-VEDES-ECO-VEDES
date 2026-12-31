import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  deleteSupabaseMediaByUrl,
  fetchAdminProfile,
  getSupabaseAdmin,
} from "@/lib/supabase-server";

function isSafeAvatar(url: string): boolean {
  if (url.startsWith("/images/")) return true;
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET() {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  const profile = await fetchAdminProfile();
  return NextResponse.json({ profile }, { headers: noStore });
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

  const fullName = clean("fullName", 160);
  const email = clean("email", 160);
  const avatar = clean("avatar", 500) || "/images/logo-acvedes.png";

  if (!fullName || !email || !isSafeAvatar(avatar)) {
    return NextResponse.json({ error: "Données de profil invalides." }, { status: 400, headers: noStore });
  }

  const { data: existing } = await sb
    .from("admin_profile")
    .select("avatar_url")
    .eq("id", "main")
    .maybeSingle();

  const { error } = await sb.from("admin_profile").upsert(
    {
      id: "main",
      full_name: fullName,
      role: clean("role", 160),
      email,
      phone: clean("phone", 60),
      avatar_url: avatar,
      bio: clean("bio", 500),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (error) {
    return NextResponse.json({ error: "Impossible d'enregistrer le profil." }, { status: 500, headers: noStore });
  }

  if (existing?.avatar_url && existing.avatar_url !== avatar) {
    await deleteSupabaseMediaByUrl(sb, existing.avatar_url);
  }

  const profile = await fetchAdminProfile();
  return NextResponse.json({ profile }, { headers: noStore });
}
