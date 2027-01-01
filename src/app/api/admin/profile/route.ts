import { NextResponse } from "next/server";
import {
  createSessionToken,
  getAdminSession,
  getSessionCookieOptions,
  hashPassword,
  validateCsrfRequest,
  verifyCurrentAdminPassword,
} from "@/lib/admin-auth";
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
  const email = clean("email", 160).toLowerCase();
  const avatar = clean("avatar", 500) || "/images/logo-acvedes.png";
  const currentPassword =
    typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword =
    typeof body.newPassword === "string" ? body.newPassword : "";
  const confirmPassword =
    typeof body.confirmPassword === "string" ? body.confirmPassword : "";

  if (!fullName || !email || !email.includes("@") || !isSafeAvatar(avatar)) {
    return NextResponse.json({ error: "Données de profil invalides." }, { status: 400, headers: noStore });
  }

  const { data: existing } = await sb
    .from("admin_profile")
    .select("avatar_url, email")
    .eq("id", "main")
    .maybeSingle();

  const previousEmail = (existing?.email ?? session.email).trim().toLowerCase();
  const emailChanged = email !== previousEmail;
  const passwordChanging = newPassword.length > 0;

  if (emailChanged || passwordChanging) {
    if (!currentPassword) {
      return NextResponse.json(
        { error: "Veuillez saisir votre mot de passe actuel pour confirmer cette modification sensible." },
        { status: 400, headers: noStore }
      );
    }
    const passwordOk = await verifyCurrentAdminPassword(currentPassword);
    if (!passwordOk) {
      return NextResponse.json(
        { error: "Mot de passe actuel incorrect." },
        { status: 401, headers: noStore }
      );
    }
  }

  if (passwordChanging) {
    if (newPassword.length < 8 || newPassword.length > 128) {
      return NextResponse.json(
        { error: "Le nouveau mot de passe doit contenir au moins 8 caractères." },
        { status: 400, headers: noStore }
      );
    }
    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "La confirmation du nouveau mot de passe ne correspond pas." },
        { status: 400, headers: noStore }
      );
    }
  }

  const upsertPayload: Record<string, unknown> = {
    id: "main",
    full_name: fullName,
    role: clean("role", 160),
    email,
    phone: clean("phone", 60),
    avatar_url: avatar,
    bio: clean("bio", 500),
    updated_at: new Date().toISOString(),
  };

  if (passwordChanging) {
    upsertPayload.password_hash = hashPassword(newPassword);
  }

  const { error } = await sb
    .from("admin_profile")
    .upsert(upsertPayload, { onConflict: "id" });

  if (error) {
    return NextResponse.json({ error: "Impossible d'enregistrer le profil." }, { status: 500, headers: noStore });
  }

  if (existing?.avatar_url && existing.avatar_url !== avatar) {
    await deleteSupabaseMediaByUrl(sb, existing.avatar_url);
  }

  const profile = await fetchAdminProfile();
  const res = NextResponse.json(
    { profile, emailChanged, passwordChanged: passwordChanging },
    { headers: noStore }
  );

  // Refresh the HttpOnly session cookie if the admin email was updated
  if (emailChanged) {
    const newToken = createSessionToken(email);
    if (newToken) {
      res.cookies.set({
        ...getSessionCookieOptions(),
        value: newToken,
      });
    }
  }

  return res;
}
