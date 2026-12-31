import { NextResponse } from "next/server";
import { fetchPublicPosts, fetchSiteSettings } from "@/lib/supabase-server";

export async function GET() {
  const [posts, settings] = await Promise.all([
    fetchPublicPosts(),
    fetchSiteSettings(),
  ]);
  return NextResponse.json(
    { posts, settings },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      },
    }
  );
}
