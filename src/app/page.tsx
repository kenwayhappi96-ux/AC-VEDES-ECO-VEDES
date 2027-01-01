import { HomePageClient } from "@/components/home-page-client";
import { GreetingModal } from "@/components/greeting-modal";
import {
  fetchCrecheAndGreeting,
  fetchPublicPosts,
  fetchSiteSettings,
} from "@/lib/supabase-server";

export const revalidate = 30;

export default async function HomePage() {
  const [posts, settings, extras] = await Promise.all([
    fetchPublicPosts(),
    fetchSiteSettings(),
    fetchCrecheAndGreeting(),
  ]);
  return (
    <>
      <GreetingModal greeting={extras.greeting} />
      <HomePageClient
        initialPosts={posts}
        settings={settings}
        partners={extras.partners}
      />
    </>
  );
}
