import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  deleteSupabaseMediaByUrl,
  fetchCrecheAndGreeting,
  getSupabaseAdmin,
} from "@/lib/supabase-server";
import type { CrecheConfig, GreetingConfig } from "@/lib/extras-types";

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

  let body: { greeting?: GreetingConfig; creche?: CrecheConfig };
  try {
    body = (await req.json()) as { greeting?: GreetingConfig; creche?: CrecheConfig };
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400, headers: noStore });
  }

  const existing = await fetchCrecheAndGreeting();
  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (body.greeting) {
    updatePayload.greeting_config = body.greeting;
  }
  if (body.creche) {
    updatePayload.creche_config = body.creche;
  }

  const { error } = await sb
    .from("site_settings")
    .update(updatePayload)
    .eq("id", "main");

  if (error) {
    return NextResponse.json(
      { error: "Impossible d'enregistrer la configuration." },
      { status: 500, headers: noStore }
    );
  }

  // Clean up any removed Supabase Storage gallery photos from Crèche
  if (body.creche) {
    const newUrls = new Set(body.creche.gallery.map((g) => g.src));
    for (const oldItem of existing.creche.gallery) {
      if (!newUrls.has(oldItem.src)) {
        await deleteSupabaseMediaByUrl(sb, oldItem.src);
      }
    }
  }

  const updated = await fetchCrecheAndGreeting();
  return NextResponse.json(updated, { headers: noStore });
}
