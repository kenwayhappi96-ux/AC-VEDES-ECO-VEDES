import { HomePageClient } from "@/components/home-page-client";
import { fetchPublicPosts, fetchSiteSettings } from "@/lib/supabase-server";

export const revalidate = 30;

export default async function HomePage() {
  const [posts, settings] = await Promise.all([
    fetchPublicPosts(),
    fetchSiteSettings(),
  ]);
  return <HomePageClient initialPosts={posts} settings={settings} />;
}
