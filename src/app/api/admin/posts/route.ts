import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  fetchPublicPosts,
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

export async function GET() {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  const posts = await fetchPublicPosts();
  return NextResponse.json({ posts }, { headers: noStore });
}

export async function POST(req: Request) {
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
    return NextResponse.json(
      { error: "Base de données Supabase non configurée (variables NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)." },
      { status: 503, headers: noStore }
    );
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
  const image = typeof body.image === "string" ? body.image.trim() : "/images/collecte-triee-tricycle.jpeg";
  const featured = Boolean(body.featured);

  if (!title || title.length > 220 || !content || content.length > 8000) {
    return NextResponse.json({ error: "Titre ou contenu invalide." }, { status: 400, headers: noStore });
  }
  if (!category || !ALLOWED_CATEGORIES.has(category)) {
    return NextResponse.json({ error: "Catégorie invalide." }, { status: 400, headers: noStore });
  }
  if (!isSafeImageUrl(image)) {
    return NextResponse.json({ error: "URL d'image non autorisée." }, { status: 400, headers: noStore });
  }

  if (featured) {
    await sb.from("posts").update({ featured: false }).eq("featured", true);
  }

  const id = `post-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
  const publishedDate = new Date().toISOString().slice(0, 10);
  const excerpt = excerptRaw || content.slice(0, 160);

  const { data, error } = await sb
    .from("posts")
    .insert({
      id,
      title,
      category,
      published_date: publishedDate,
      excerpt,
      content,
      image_url: image,
      featured,
      display_order: featured ? 0 : 1,
    })
    .select("id, title, category, published_date, excerpt, content, image_url, featured")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Impossible d'enregistrer la publication." },
      { status: 500, headers: noStore }
    );
  }

  return NextResponse.json({ post: mapPostRow(data) }, { status: 201, headers: noStore });
}
