import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Actualités & Campagnes — AC-VEDES, ECO VEDES, L.I.C & Santé",
  description:
    "Toutes les actualités, affiches, opérations de salubrité ECO VEDES, animations L.I.C JEUX et nouvelles du Centre de Santé La Persévérance d'Olembé.",
  alternates: { canonical: "/actualites" },
};
import { NewsFeedClient } from "@/components/news-feed-client";

export default function ActualitesPage() {
  return (
    <div>
      <PageHero
        kicker="Vie de l'association"
        title="Actualités, campagnes & publications."
        subtitle="Retrouvez toutes les affiches, opérations de nettoyage ECO VEDES, événements L.I.C JEUX et communiqués officiels d'AC-VEDES."
        breadcrumb="Actualités"
      />
      <NewsFeedClient />
    </div>
  );
}
