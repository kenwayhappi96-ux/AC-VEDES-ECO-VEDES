import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  deleteSupabaseMediaByUrl,
  getSupabaseAdmin,
  mapPostRow,
} from "@/lib/supabase-server";
import type { NewsCategory } from "@/lib/data";

const ALLOWED_CATEGORIES = new Set<NewsCategory>([
  "ECO VEDES",
  "L.I.C JEUX",
  "Santé La Persévérance",
  "Sport & Loisirs",
  "Crèche Le Ciel Bleu",
  "Communauté",
]);

function isSafeImageUrl(url: string): boolean {
  if (url.startsWith("/images/")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  if (!id || id.length > 120) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400, headers: noStore });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400, headers: noStore });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const category = typeof body.category === "string" ? (body.category as NewsCategory) : null;
  const content = typeof body.content === "string" ? body.content.trim() : "";
  const excerptRaw = typeof body.excerpt === "string" ? body.excerpt.trim() : "";
  const image = typeof body.image === "string" ? body.image.trim() : "";
  const featured = Boolean(body.featured);

  if (!title || title.length > 220 || !content || content.length > 8000) {
    return NextResponse.json({ error: "Titre ou contenu invalide." }, { status: 400, headers: noStore });
  }
  if (!category || !ALLOWED_CATEGORIES.has(category)) {
    return NextResponse.json({ error: "Catégorie invalide." }, { status: 400, headers: noStore });
  }
  if (!image || !isSafeImageUrl(image)) {
    return NextResponse.json({ error: "URL d'image non autorisée." }, { status: 400, headers: noStore });
  }

  const { data: existing } = await sb
    .from("posts")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (featured) {
    await sb.from("posts").update({ featured: false }).neq("id", id);
  }

  const { data, error } = await sb
    .from("posts")
    .update({
      title,
      category,
      excerpt: excerptRaw || content.slice(0, 160),
      content,
      image_url: image,
      featured,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id, title, category, published_date, excerpt, content, image_url, featured")
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Impossible de modifier la publication." }, { status: 500, headers: noStore });
  }

  // Delete old uploaded image from Supabase Storage if it was replaced
  if (existing?.image_url && existing.image_url !== image) {
    await deleteSupabaseMediaByUrl(sb, existing.image_url);
  }

  return NextResponse.json({ post: mapPostRow(data) }, { headers: noStore });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  if (!id || id.length > 120) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400, headers: noStore });
  }

  const { data: existing } = await sb
    .from("posts")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  const { error } = await sb.from("posts").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: "Impossible de supprimer la publication." }, { status: 500, headers: noStore });
  }

  if (existing?.image_url) {
    await deleteSupabaseMediaByUrl(sb, existing.image_url);
  }

  return NextResponse.json({ ok: true }, { headers: noStore });
}
