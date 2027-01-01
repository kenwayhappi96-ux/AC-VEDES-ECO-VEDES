import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { JobsPageClient } from "@/components/jobs-page-client";
import { fetchCrecheAndGreeting } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Emplois, Formations & Bénévolat — Nous rejoindre | AC-VEDES Douala",
  description:
    "Découvrez les offres d'emploi, formations pratiques de 3 mois (insertion professionnelle des jeunes) et opportunités de bénévolat chez AC-VEDES & ECO VEDES à Douala.",
  alternates: { canonical: "/rejoindre" },
};

export default async function RejoindrePage() {
  const { jobs } = await fetchCrecheAndGreeting();

  return (
    <div>
      <PageHero
        kicker="Emplois • Formations • Bénévolat"
        title="Nous rejoindre & bâtir votre avenir avec AC-VEDES."
        subtitle="Formations pratiques de 3 mois pour les jeunes, appels à candidature et missions de volontariat à Logbessou Sodikombo, Douala 5e."
        breadcrumb="Nous rejoindre"
      />

      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1200px] mx-auto">
          <JobsPageClient jobs={jobs} />
        </div>
      </section>
    </div>
  );
}
