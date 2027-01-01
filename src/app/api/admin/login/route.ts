import { NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  createSessionToken,
  getSessionCookieOptions,
  isAdminAuthConfigured,
  validateCsrfRequest,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "local";
}

export async function POST(req: Request) {
  const noStore = { "Cache-Control": "no-store" };

  if (!(await validateCsrfRequest(req))) {
    return NextResponse.json(
      { error: "Requête invalide (jeton de sécurité expiré). Veuillez rafraîchir la page." },
      { status: 403, headers: noStore }
    );
  }

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "L'accès administrateur n'est pas encore configuré sur ce serveur (variables ADMIN_EMAIL, ADMIN_PASSWORD et ADMIN_SESSION_SECRET).",
      },
      { status: 503, headers: noStore }
    );
  }

  const ip = getClientIp(req);
  if (!checkLoginRateLimit(ip)) {
    return NextResponse.json(
      { error: "Trop de tentatives de connexion. Réessayez dans 15 minutes." },
      { status: 429, headers: noStore }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await req.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Format de requête invalide." },
      { status: 400, headers: noStore }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password || email.length > 160 || password.length > 128) {
    return NextResponse.json(
      { error: "Identifiants invalides." },
      { status: 400, headers: noStore }
    );
  }

  if (!(await verifyAdminCredentials(email, password))) {
    return NextResponse.json(
      { error: "Adresse e-mail ou mot de passe incorrect." },
      { status: 401, headers: noStore }
    );
  }

  const token = createSessionToken(email);
  if (!token) {
    return NextResponse.json(
      { error: "Impossible d'ouvrir la session administrateur." },
      { status: 500, headers: noStore }
    );
  }

  clearLoginRateLimit(ip);

  const res = NextResponse.json(
    { ok: true, email: email.toLowerCase() },
    { status: 200, headers: noStore }
  );
  res.cookies.set({
    ...getSessionCookieOptions(),
    value: token,
  });
  return res;
}
