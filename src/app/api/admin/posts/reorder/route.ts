import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import { fetchPublicPosts, getSupabaseAdmin } from "@/lib/supabase-server";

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
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503, headers: noStore });
  }

  let body: { orderedIds?: unknown };
  try {
    body = (await req.json()) as { orderedIds?: unknown };
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400, headers: noStore });
  }

  if (
    !Array.isArray(body.orderedIds) ||
    body.orderedIds.length === 0 ||
    body.orderedIds.length > 200 ||
    !body.orderedIds.every((id) => typeof id === "string" && id.length > 0 && id.length <= 120)
  ) {
    return NextResponse.json({ error: "Liste d'ordre invalide." }, { status: 400, headers: noStore });
  }

  const orderedIds = body.orderedIds as string[];
  const now = new Date().toISOString();

  // Persist sequential display_order (1..N) and sync featured=true on position #1 without ever deleting any post
  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      sb
        .from("posts")
        .update({
          display_order: idx + 1,
          featured: idx === 0,
          updated_at: now,
        })
        .eq("id", id)
    )
  );

  const failed = results.find((r) => r.error);
  if (failed?.error) {
    return NextResponse.json(
      { error: "Impossible de mettre à jour l'ordre des publications." },
      { status: 500, headers: noStore }
    );
  }

  const posts = await fetchPublicPosts();
  return NextResponse.json({ posts }, { headers: noStore });
}
