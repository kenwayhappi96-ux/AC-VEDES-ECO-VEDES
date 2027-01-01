import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { AdminPublisherClient } from "@/components/admin-publisher-client";
import { AdminLoginClient } from "@/components/admin-login-client";
import { getAdminSession } from "@/lib/admin-auth";
import {
  fetchAdminProfile,
  fetchCrecheAndGreeting,
  fetchPublicPosts,
  fetchSiteSettings,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return (
      <div>
        <PageHero
          kicker="Administration AC-VEDES"
          title="Espace réservé aux administrateurs."
          subtitle="Seule l'équipe habilitée d'AC-VEDES peut se connecter pour publier des actualités sur le site."
          breadcrumb="Administration"
        />
        <AdminLoginClient />
      </div>
    );
  }

  const [posts, settings, profile, extras] = await Promise.all([
    fetchPublicPosts(),
    fetchSiteSettings(),
    fetchAdminProfile(),
    fetchCrecheAndGreeting(),
  ]);

  return (
    <div>
      <PageHero
        kicker="Administration AC-VEDES"
        title="Studio de publication officiel."
        subtitle="Publiez, modifiez ou supprimez les affiches, campagnes et actualités des 5 départements d'AC-VEDES en temps réel."
        breadcrumb="Administration"
      />
      <AdminPublisherClient
        adminEmail={session.email}
        initialPosts={posts}
        initialSettings={settings}
        initialProfile={profile}
        initialGreeting={extras.greeting}
        initialCreche={extras.creche}
        initialJobs={extras.jobs}
        dbConnected={isSupabaseConfigured()}
      />
    </div>
  );
}
