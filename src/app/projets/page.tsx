import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectsPageClient } from "@/components/projects-page-client";
import { fetchCrecheAndGreeting } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nos Projets — Recherche de financement & Projets en cours | AC-VEDES",
  description:
    "Découvrez les projets à la recherche de financement (forage, réhabilitation du centre multisports, crèche, centre de formation aux petits métiers) et les projets en cours d'AC-VEDES à Douala.",
  alternates: { canonical: "/projets" },
};

export default async function ProjetsPage() {
  const { projects } = await fetchCrecheAndGreeting();

  return (
    <div>
      <PageHero
        kicker="Projets • Financement • Impact terrain"
        title="Nos projets à financer & nos actions en cours."
        subtitle="AC-VEDES conçoit et porte des projets concrets pour les familles et les jeunes au Cameroun. Découvrez nos besoins actuels de financement et nos réalisations actives."
        breadcrumb="Nos Projets"
      />

      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1200px] mx-auto">
          <ProjectsPageClient projects={projects} />
        </div>
      </section>
    </div>
  );
}
