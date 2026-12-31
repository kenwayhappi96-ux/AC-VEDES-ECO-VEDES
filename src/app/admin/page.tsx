import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};
import { AdminPublisherClient } from "@/components/admin-publisher-client";
import { AdminLoginClient } from "@/components/admin-login-client";
import { getAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();

  return (
    <div>
      <PageHero
        kicker="Administration AC-VEDES"
        title={
          session
            ? "Studio de publication officiel."
            : "Espace réservé aux administrateurs."
        }
        subtitle={
          session
            ? "Publiez, modifiez ou supprimez les affiches, campagnes et actualités des 5 départements d'AC-VEDES."
            : "Seule l'équipe habilitée d'AC-VEDES peut se connecter pour publier des actualités sur le site."
        }
        breadcrumb="Administration"
      />
      {session ? (
        <AdminPublisherClient adminEmail={session.email} />
      ) : (
        <AdminLoginClient />
      )}
    </div>
  );
}
