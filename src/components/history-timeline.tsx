"use client";

import { useMemo, useState } from "react";
import { ScrollReveal } from "./scroll-reveal";
import { useLang } from "@/lib/i18n";

type MilestoneDomain = "all" | "education" | "sante" | "sport" | "ecologie";

interface Milestone {
  id: string;
  year: string;
  titleFr: string;
  titleEn: string;
  descFr: string;
  descEn: string;
  tagFr: string;
  tagEn: string;
  domain: Exclude<MilestoneDomain, "all">;
  highlight?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "2008-gestation",
    year: "2008",
    titleFr: "Gestation & diagnostic communautaire",
    titleEn: "Inception & community diagnosis",
    descFr:
      "Phase de diagnostic sur le terrain et élaboration du projet associatif au service de l'éducation, de la santé et de l'équilibre social.",
    descEn:
      "Field assessment phase and design of the associative project dedicated to education, health, and social balance.",
    tagFr: "Fondation",
    tagEn: "Foundation",
    domain: "education",
  },
  {
    id: "2011-2012-ludotheque",
    year: "2011 – 2012",
    titleFr: "Première Ludothèque au Cameroun",
    titleEn: "First Toy Library in Cameroon",
    descFr:
      "En partenariat avec C.I.E.LO et AFAM — Ouverture de la toute première ludothèque au Cameroun pour offrir le jeu et la lecture aux enfants.",
    descEn:
      "In partnership with C.I.E.LO and AFAM — Opening of the very first toy library in Cameroon to bring play and reading to children.",
    tagFr: "Éducation & Jeux",
    tagEn: "Education & Play",
    domain: "education",
    highlight: "Partenariat C.I.E.LO & AFAM",
  },
  {
    id: "2012-creation",
    year: "2012",
    titleFr: "Création officielle d'AC-VEDES",
    titleEn: "Official Registration of AC-VEDES",
    descFr:
      "Déclaration officielle de l'Association Camerounaise des Volontaires pour l'éducation, la Santé, la Promotion des droits des enfants et pour l'équilibre Social.",
    descEn:
      "Official legal registration of AC-VEDES as a Cameroonian volunteer association.",
    tagFr: "Reconnaissance officielle",
    tagEn: "Official status",
    domain: "education",
  },
  {
    id: "2013-douala3",
    year: "2013",
    titleFr: "Bibliothèque-Ludothèque de Douala 3e",
    titleEn: "Douala 3rd Library & Toy Library",
    descFr:
      "Ouverture d'un espace dédié à Douala 3e pour démocratiser l'accès au livre, à la lecture et aux jeux éducatifs dans les quartiers.",
    descEn:
      "Opening of a dedicated space in Douala 3rd to expand access to books, reading, and educational games.",
    tagFr: "Éducation & Lecture",
    tagEn: "Education & Reading",
    domain: "education",
  },
  {
    id: "2014-lic",
    year: "2014",
    titleFr: "Déploiement de la Ludothèque Itinérante (L.I.C)",
    titleEn: "Launch of the Mobile Toy Library (L.I.C)",
    descFr:
      "Mise en place d'une ludothèque mobile allant directement vers les enfants des zones rurales, des écoles, des paroisses et des mairies.",
    descEn:
      "Deployment of a mobile toy library reaching children directly in rural areas, schools, parishes, and municipalities.",
    tagFr: "Zones rurales & Écoles",
    tagEn: "Rural areas & Schools",
    domain: "education",
  },
  {
    id: "2014-2015-sante",
    year: "2014 – 2015",
    titleFr: "Construction de 10 bâtiments — Centre de Santé La Persévérance",
    titleEn: "Construction of 10 Buildings — La Persévérance Health Center",
    descFr:
      "Construction des 10 bâtiments du Centre de Santé La Persévérance au village Ma'a Jérusalem (Mbam-et-Kim), sous la supervision de la Vice-Présidente Mme Nicole Solange TAHANE.",
    descEn:
      "Construction of 10 buildings for La Persévérance Health Center in Ma'a Jérusalem (Mbam-et-Kim), supervised by Vice-President Nicole Solange TAHANE.",
    tagFr: "Santé & Infrastructures",
    tagEn: "Health & Infrastructure",
    domain: "sante",
    highlight: "10 bâtiments construits",
  },
  {
    id: "2016-sport",
    year: "2016",
    titleFr: "Centre Sportif de Logbessou Sodikombo (3 000 m²)",
    titleEn: "Logbessou Sodikombo Sports Center (3,000 m²)",
    descFr:
      "Construction d'un centre sportif communautaire de 3 000 m² à Douala 5e et lancement du Tournoi Jeunes Espoirs, organisé chaque année depuis 2016.",
    descEn:
      "Construction of a 3,000 m² community sports center in Douala 5th and launch of the annual Jeunes Espoirs Tournament.",
    tagFr: "Sport & Jeunesse",
    tagEn: "Sports & Youth",
    domain: "sport",
    highlight: "3 000 m² · Tournoi annuel depuis 2016",
  },
  {
    id: "2019-2020-infrastructures",
    year: "2019 – 2020",
    titleFr: "20 latrines, ponts & escaliers communautaires",
    titleEn: "20 Latrines, Bridges & Community Stairs",
    descFr:
      "Construction de 20 latrines, ponts et escaliers dans les quartiers pour améliorer l'accessibilité, l'hygiène et l'assainissement au quotidien.",
    descEn:
      "Construction of 20 latrines, bridges, and stairways to improve neighborhood accessibility, hygiene, and sanitation.",
    tagFr: "Assainissement",
    tagEn: "Sanitation",
    domain: "sante",
    highlight: "20 ouvrages réalisés",
  },
  {
    id: "2020-2021-covid",
    year: "2020 – 2021",
    titleFr: "Campagnes nationales de prévention COVID-19",
    titleEn: "COVID-19 Prevention Campaigns",
    descFr:
      "Campagnes de sensibilisation sur le terrain, distribution de kits sanitaires et actions de protection auprès des familles vulnérables.",
    descEn:
      "Field awareness campaigns, distribution of hygiene kits, and preventive health outreach for vulnerable families.",
    tagFr: "Santé publique",
    tagEn: "Public Health",
    domain: "sante",
  },
  {
    id: "2024-2025-creche",
    year: "2024 – 2025",
    titleFr: "Ouverture de la Crèche « Le Ciel Bleu » & Tournoi Jeunes Espoirs",
    titleEn: "Opening of “Le Ciel Bleu” Nursery & Jeunes Espoirs Tournament",
    descFr:
      "Inauguration de la Crèche-Garderie Le Ciel Bleu pour l'éveil des tout-petits (3 mois – 6 ans) et poursuite du Tournoi Jeunes Espoirs (édition 2024–2025).",
    descEn:
      "Launch of Le Ciel Bleu Nursery for early childhood care (3 months – 6 years) and continuation of the 2024–2025 Jeunes Espoirs Tournament.",
    tagFr: "Petite Enfance & Sport",
    tagEn: "Early Childhood & Sports",
    domain: "sport",
    highlight: "Crèche-Garderie ouverte",
  },
  {
    id: "2025-2026-ecovedes",
    year: "2025 – 2026",
    titleFr: "ECO VEDES (500 ménages) & Insertion des Jeunes",
    titleEn: "ECO VEDES (500 Households) & Youth Training",
    descFr:
      "Déploiement de la pré-collecte triée en 5 flux, formation des pré-collecteurs de Douala avec la RPU et la Communauté Urbaine de Douala (CUD), partenariat VESA Sodikombo, et lancement du projet Pâtisserie & Formation pratique de 3 mois.",
    descEn:
      "Expansion of 5-stream waste sorting, training of Douala waste pre-collectors with RPU and the City of Douala (CUD), VESA Sodikombo partnership, plus the 3-month practical pastry & youth self-employment training.",
    tagFr: "Écologie & Auto-emploi",
    tagEn: "Ecology & Self-employment",
    domain: "ecologie",
    highlight: "500 ménages · 6 agents",
  },
];

const DOMAIN_COLORS: Record<Exclude<MilestoneDomain, "all">, { badge: string; dot: string; border: string }> = {
  education: {
    badge: "bg-[#EFF6FF] text-[#0077CC] border-[#0077CC]/25",
    dot: "bg-[#0077CC] ring-[#0077CC]/25",
    border: "hover:border-[#0077CC]/50",
  },
  sante: {
    badge: "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/25",
    dot: "bg-[#DC2626] ring-[#DC2626]/25",
    border: "hover:border-[#DC2626]/45",
  },
  sport: {
    badge: "bg-[#FEF9C3] text-[#854D0E] border-[#EAB308]/40",
    dot: "bg-[#EAB308] ring-[#FACC15]/35",
    border: "hover:border-[#EAB308]/60",
  },
  ecologie: {
    badge: "bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30",
    dot: "bg-[#16A34A] ring-[#16A34A]/25",
    border: "hover:border-[#16A34A]/50",
  },
};

export function HistoryTimeline() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [domain, setDomain] = useState<MilestoneDomain>("all");

  const filtered = useMemo(
    () => (domain === "all" ? MILESTONES : MILESTONES.filter((m) => m.domain === domain)),
    [domain]
  );

  const FILTERS: Array<{ id: MilestoneDomain; label: string }> = [
    { id: "all", label: isEn ? `All milestones (${MILESTONES.length})` : `Tout l'historique (${MILESTONES.length})` },
    { id: "education", label: isEn ? "Education & L.I.C" : "Éducation & L.I.C" },
    { id: "sante", label: isEn ? "Health & Works" : "Santé & Ouvrages" },
    { id: "sport", label: isEn ? "Sports & Nursery" : "Sport & Crèche" },
    { id: "ecologie", label: isEn ? "ECO VEDES & Jobs" : "ECO VEDES & Emploi" },
  ];

  return (
    <section
      id="realisations"
      className="relative py-20 sm:py-28 px-5 sm:px-8 av-section-sun border-t border-slate-200/70 scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto">
        <ScrollReveal>
          <header className="max-w-3xl mx-auto text-center">
            <span className="av-eyebrow text-[#0077CC]">
              {isEn ? "2008 → 2026 • Track Record" : "2008 → 2026 • Parcours & Réalisations"}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#072347] leading-tight">
              {isEn
                ? "18 years of concrete impact for communities in Cameroon."
                : "18 ans d'actions concrètes pour le développement communautaire."}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isEn
                ? "Before asking for new funding, we proudly show what we have already built on the ground with our volunteers and financial partners."
                : "Parce que la confiance se prouve par les actes : découvrez chronologiquement tout ce qu'AC-VEDES a bâti sur le terrain avec ses volontaires et partenaires."}
            </p>

            {/* Badge Bailleur institutionnel AFD */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-[#072347] text-white text-xs font-semibold shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
              <span>
                {isEn
                  ? "Financial Partner: AFD — French Development Agency • C.I.E.LO • AFAM • MEU • EEC"
                  : "Bailleur & Partenaires financiers : AFD (Agence Française de Développement) • C.I.E.LO • AFAM • MEU • EEC"}
              </span>
            </div>
          </header>
        </ScrollReveal>

        {/* Chiffres clés des réalisations */}
        <ScrollReveal delay={80}>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {[
              { value: "18 ans", label: isEn ? "Field presence (2008–2026)" : "D'action terrain (2008–2026)" },
              { value: "10 bâtiments", label: isEn ? "Built in Ma'a Jérusalem" : "Construits à Ma'a Jérusalem" },
              { value: "3 000 m²", label: isEn ? "Sports center in Logbessou" : "Centre sportif à Logbessou" },
              { value: "20 ouvrages", label: isEn ? "Latrines, bridges & stairs" : "Latrines, ponts & escaliers" },
            ].map((stat) => (
              <div
                key={stat.value}
                className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 text-center shadow-xs"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#072347]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Filtres par domaine */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setDomain(f.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                domain === f.id
                  ? "bg-[#072347] text-[#FDE047] shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Arborescence chronologique (Tronc central sur desktop, gauche sur mobile) */}
        <div className="relative mt-12 sm:mt-16">
          {/* Tronc vertical dégradé aux couleurs AC-VEDES */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-1 rounded-full bg-gradient-to-b from-[#0077CC] via-[#FACC15] to-[#16A34A]"
          />

          <div className="space-y-7 sm:space-y-10">
            {filtered.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const palette = DOMAIN_COLORS[item.domain];

              return (
                <ScrollReveal key={item.id} delay={(idx % 3) * 70}>
                  <div className="relative grid grid-cols-1 md:grid-cols-2 items-center">
                    {/* Nœud central lumineux */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full border-[3px] border-white shadow-md ring-4 z-10 ${palette.dot}`}
                    />

                    {/* Branche horizontale desktop */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] w-10 bg-gradient-to-r from-[#0077CC]/45 to-[#FACC15]/80 ${
                        isLeft ? "right-1/2 mr-2" : "left-1/2 ml-2"
                      }`}
                    />

                    {/* Carte positionnée à gauche ou à droite en alternance sur desktop */}
                    <div
                      className={`pl-12 md:pl-0 ${
                        isLeft
                          ? "md:pr-14 md:col-start-1"
                          : "md:pl-14 md:col-start-2"
                      }`}
                    >
                      <article
                        className={`group relative rounded-3xl bg-white border border-slate-200/95 p-6 sm:p-7 shadow-[0_12px_30px_-14px_rgba(7,35,71,0.16)] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${palette.border}`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#072347] text-[#FDE047] font-display text-xs sm:text-sm font-bold tracking-wide">
                            {item.year}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${palette.badge}`}
                          >
                            {isEn ? item.tagEn : item.tagFr}
                          </span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#072347] leading-snug">
                          {isEn ? item.titleEn : item.titleFr}
                        </h3>

                        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {isEn ? item.descEn : item.descFr}
                        </p>

                        {item.highlight && (
                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#0077CC]">
                            <svg
                              viewBox="0 0 24 24"
                              className="w-4 h-4 text-[#16A34A] shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m5 12 5 5L20 7" />
                            </svg>
                            <span>{item.highlight}</span>
                          </div>
                        )}
                      </article>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
