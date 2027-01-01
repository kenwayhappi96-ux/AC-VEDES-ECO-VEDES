"use client";

import Link from "next/link";
import {
  ECO_SERVICES,
  IMPACT_STATS,
  NewsPost,
  ORG,
  POLES,
  VISIONS,
  buildWhatsAppUrl,
  formatDateFr,
} from "@/lib/data";
import type { SiteSettings } from "@/lib/supabase-server";
import type { PartnerItem } from "@/lib/extras-types";
import { useLang } from "@/lib/i18n";
import { ScrollReveal } from "./scroll-reveal";

function VisionIcon({ kind }: { kind: "trash" | "recycle" | "shield" }) {
  if (kind === "trash") {
    return (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18" />
        <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
      </svg>
    );
  }
  if (kind === "recycle") {
    return (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
        <path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.77 1.77 0 0 0 0-1.78L17.9 11.4" />
        <path d="M14.5 5.5 12 1.8a1.8 1.8 0 0 0-3.1 0L6.4 6.1" />
        <path d="m14 16-3 3 3 3" />
        <path d="m8.2 12.2-1-2.7-2.7 1" />
        <path d="m16.2 6.8 2.8.7.7-2.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

const POLE_EN: Record<
  string,
  { tag: string; title: string; subtitle: string; description: string; highlights: string[] }
> = {
  "eco-vedes": {
    tag: "Hygiene & Sanitation",
    title: "ECO VEDES",
    subtitle: "Hygiene • Cleanliness • Sanitation",
    description:
      "Our hygiene and sanitation department supports 500 households in Douala for cleaner, healthier neighborhoods. 350 households already contribute financially, served daily by 6 paid volunteer agents.",
    highlights: [
      "500 households supported (350 paying)",
      "6 paid volunteer agents on duty daily",
      "5-stream waste sorting, cleaning & ECO VEDES AFTER",
    ],
  },
  "lic-jeux": {
    tag: "Education & Youth",
    title: "Mobile Toy Library Cameroon (L.I.C)",
    subtitle: "Play, Learn, Grow!",
    description:
      "We go to children where they live and learn: schools, parishes, families, and companies. We bring games, reading, birthdays, Christmas parties, and street festivals to thousands of children.",
    highlights: [
      "Schools, parishes, families & company events",
      "Games, reading, birthdays & Christmas parties",
      "Neighborhood street festivals",
    ],
  },
  "sante-perseverance": {
    tag: "Health Department",
    title: "Health: La Persévérance Centers",
    subtitle: "Olembé (City of Healing) & Ma'a Jérusalem",
    description:
      "La Persévérance Health Center in Olembé offers quality care, reliable lab tests, and medicines for the whole family. In Ma'a Jérusalem (Mbam-et-Kim), all 10 rooms are built and we are now equipping the center.",
    highlights: [
      "Olembé: qualified staff, care & reliable tests",
      "Ma'a Jérusalem: 10 rooms already built",
      "Goal: equip the center for surrounding villages",
    ],
  },
  "centre-sportif": {
    tag: "Sports & Leisure",
    title: "Sports & Leisure Center",
    subtitle: "Logbessou Sodikombo · Douala 5e",
    description:
      "Located in Douala 5e, this center gives young people a safe space for sports and community leisure. Our goal is to make it safer, better lit, and even more welcoming.",
    highlights: [
      "Sports & leisure hub in Douala 5e",
      "Youth mentoring & community cohesion",
      "Project: safety, lighting & upgrades",
    ],
  },
  "ciel-bleu": {
    tag: "Early Childhood & Water",
    title: "Le Ciel Bleu Nursery & Borehole",
    subtitle: "Early childhood care & clean water access",
    description:
      "We aim to offer toddlers an even brighter, safer environment at Le Ciel Bleu Nursery while providing clean drinking water to the neighborhood through a community borehole.",
    highlights: [
      "Warm, safe early childhood environment",
      "Strict hygiene monitored by ECO VEDES",
      "Community borehole project for clean water",
    ],
  },
};

const VISION_EN = [
  {
    num: "01",
    title: "Waste management & sorting",
    description:
      "Supporting 500 households in Douala to stop dumping waste in streets and drains and adopt home waste sorting.",
  },
  {
    num: "02",
    title: "Recycling & recovery",
    description:
      "Promoting recovery and transformation of recyclable waste under our motto: “Sort today, value tomorrow”.",
  },
  {
    num: "03",
    title: "Health, education & solidarity",
    description:
      "Since 2008, AC-VEDES has acted for local healthcare, the L.I.C toy library, youth sports, and early childhood.",
  },
];

const SERVICE_EN: Record<string, { title: string; category: string; shortDesc: string; target: string }> = {
  "pre-collecte": {
    title: "Household Waste Pre-Collection",
    category: "Households & Districts",
    shortDesc:
      "Our 6 paid volunteer agents serve 500 households in Douala using 5-bin sorting tricycles for cleaner neighborhoods.",
    target: "Households, buildings, shops",
  },
  nettoyage: {
    title: "Professional Cleaning",
    category: "Offices & Homes",
    shortDesc:
      "Complete upkeep of offices, homes, shops, nurseries, and shared spaces by a trained and equipped team.",
    target: "Companies, homes, schools",
  },
  desinfection: {
    title: "Sanitary Disinfection",
    category: "Hygiene & Health",
    shortDesc:
      "Antibacterial and virucidal surface treatment for offices, schools, nurseries, and public reception areas.",
    target: "Schools, offices, clinics, homes",
  },
  deratisation: {
    title: "Rodent Control",
    category: "Sanitation",
    shortDesc:
      "Preventive and curative rodent control for homes, food shops, warehouses, and restaurants.",
    target: "Shops, warehouses, residences",
  },
  desinsectisation: {
    title: "Pest Control",
    category: "Sanitation",
    shortDesc:
      "Targeted eradication of cockroaches, mosquitoes, ants, bedbugs, and crawling or flying insects.",
    target: "Homes, hotels, restaurants",
  },
  "apres-evenement": {
    title: "Post-Event Cleaning",
    category: "ECO VEDES AFTER",
    shortDesc:
      "You live, work, and celebrate — we clean, sort waste, and restore your venues to spotless condition.",
    target: "Event organizers, venues, families",
  },
};

const STATS_EN = [
  { value: "Since 2008", label: "Volunteer commitment in Cameroon" },
  { value: "500 homes", label: "Supported by ECO VEDES in Douala" },
  { value: "350 homes", label: "Already contributing financially" },
  { value: "6 agents", label: "Paid volunteers on duty daily" },
];

export function HomePageClient({
  initialPosts,
  settings,
  partners,
}: {
  initialPosts: NewsPost[];
  settings: SiteSettings;
  partners: PartnerItem[];
}) {
  const { lang } = useLang();
  const isEn = lang === "en";
  const allPosts = initialPosts;
  const featuredPost = allPosts[0];
  const recentPosts = allPosts.slice(1, 4);
  const liveStatsFr = [
    IMPACT_STATS[0],
    { value: settings.householdsTotal, label: IMPACT_STATS[1].label },
    { value: settings.householdsPaying, label: IMPACT_STATS[2].label },
    { value: settings.agentsCount, label: IMPACT_STATS[3].label },
  ];

  const waEco = buildWhatsAppUrl(
    isEn
      ? "Hello AC-VEDES / ECO VEDES, I would like to book a service or learn more about your actions."
      : "Bonjour ECO VEDES / AC-VEDES, je souhaite réserver un service ou en savoir plus sur la pré-collecte des ordures à Douala."
  );

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO PLEIN ÉCRAN */}
      <section className="relative min-h-[90svh] flex items-center justify-center pt-32 pb-52 sm:pt-36 sm:pb-60 px-5 sm:px-8 text-center text-white bg-[#072347] overflow-hidden isolate">
        <img
          src="/images/hero-equipe-nettoyage.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 w-full h-full object-cover object-top opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#072347]/68 via-[#072347]/48 via-55% to-[#051730]/96"
        />
        <div className="av-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 -bottom-24 w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.24)_0%,transparent_65%)] blur-xl -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-28 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.26)_0%,transparent_65%)] blur-xl -z-10"
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <ScrollReveal delay={0}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 mb-7 rounded-full bg-[#FACC15]/12 border border-[#FACC15]/35 backdrop-blur-sm text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE047]">
              <span className="relative w-2 h-2 rounded-full bg-[#FACC15] text-[#FACC15] av-ping-dot" />
              {isEn
                ? `AC-VEDES • Cameroonian Volunteers since ${ORG.foundedYear}`
                : `AC-VEDES • Volontaires au Cameroun depuis ${ORG.foundedYear}`}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.05] tracking-[-0.025em] text-white">
              {isEn
                ? "Acting for cleaner cities, healthcare, children, and social balance."
                : "Agir pour une ville propre, la santé, les enfants et l'équilibre social."}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <p className="mt-5 font-display italic text-xl sm:text-2xl text-[#FDE047]">
              {isEn
                ? "“A clean environment, a healthy life”"
                : `« ${ORG.slogan} »`}
            </p>

            <p className="mt-5 max-w-2xl mx-auto text-[15.5px] sm:text-[17px] leading-relaxed text-slate-200/85">
              {isEn ? (
                <>
                  Cameroonian Association of Volunteers for Education, Health, Children&apos;s Rights and Social Balance. Since {ORG.foundedYear}, we act on the ground through{" "}
                  <strong className="text-white">ECO VEDES</strong>,{" "}
                  <strong className="text-white">L.I.C Toy Library</strong>,{" "}
                  <strong className="text-white">La Persévérance Health Centers</strong>,{" "}
                  <strong className="text-white">Logbessou Sports Center</strong>, and{" "}
                  <strong className="text-white">Le Ciel Bleu Nursery</strong>.
                </>
              ) : (
                <>
                  {ORG.fullName}. Depuis {ORG.foundedYear}, nous agissons sur le terrain à travers{" "}
                  <strong className="text-white">ECO VEDES</strong>, la{" "}
                  <strong className="text-white">Ludothèque L.I.C</strong>, les{" "}
                  <strong className="text-white">Centres de Santé La Persévérance</strong>, le{" "}
                  <strong className="text-white">Centre sportif de Logbessou</strong> et la{" "}
                  <strong className="text-white">Crèche-garderie Le Ciel Bleu</strong>.
                </>
              )}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/services"
                className="av-btn-primary inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-[15px] font-semibold"
              >
                <span>{isEn ? "Discover ECO VEDES" : "Découvrir ECO VEDES"}</span>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>

              <Link
                href="/actualites"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-[15px] font-semibold text-white bg-white/6 border border-white/28 backdrop-blur-sm hover:bg-white/14 hover:border-white/55 transition-all"
              >
                {isEn ? "View our news" : "Voir nos publications"}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. CARTES DÉPARTEMENTS FLOTTANTES */}
      <section className="relative z-20 -mt-36 sm:-mt-40 px-5 sm:px-8" aria-label="Nos 5 départements d'action">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POLES.map((pole, idx) => {
            const en = POLE_EN[pole.slug];
            const barClass =
              pole.accent === "eco"
                ? "from-[#16A34A] to-[#0077CC]"
                : pole.accent === "lic"
                ? "from-[#EAB308] to-[#FACC15]"
                : pole.accent === "sante"
                ? "from-[#DC2626] to-[#16A34A]"
                : pole.accent === "sport"
                ? "from-[#0077CC] to-[#072347]"
                : "from-[#0284C7] to-[#38BDF8]";
            const cardTint =
              pole.accent === "eco"
                ? "from-[#DCFCE7]/85 via-white to-white border-[#16A34A]/25"
                : pole.accent === "lic"
                ? "from-[#FEF9C3]/90 via-white to-white border-[#EAB308]/35"
                : pole.accent === "sante"
                ? "from-[#FEE2E2]/65 via-white to-[#F0FDF4]/50 border-[#DC2626]/20"
                : pole.accent === "sport"
                ? "from-[#DBEAFE]/80 via-white to-white border-[#0077CC]/25"
                : "from-[#E0F2FE]/85 via-white to-white border-[#0284C7]/25";
            const badgeClass =
              pole.accent === "eco"
                ? "bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/25"
                : pole.accent === "lic"
                ? "bg-[#FEF9C3] text-[#92400E] border-[#EAB308]/35"
                : pole.accent === "sante"
                ? "bg-[#FEE2E2] text-[#B91C1C] border-[#DC2626]/25"
                : pole.accent === "sport"
                ? "bg-[#DBEAFE] text-[#005999] border-[#0077CC]/25"
                : "bg-[#E0F2FE] text-[#0369A1] border-[#0284C7]/25";

            return (
              <ScrollReveal key={pole.slug} delay={(idx % 3) * 90} className="h-full">
                <article
                  className={`group relative h-full bg-gradient-to-b ${cardTint} rounded-3xl border p-7 sm:p-8 shadow-[0_30px_60px_-18px_rgba(7,35,71,0.22)] hover:-translate-y-2 hover:shadow-[0_40px_75px_-20px_rgba(7,35,71,0.3)] transition-all duration-500 overflow-hidden flex flex-col`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${barClass}`}
                  />
                  <div className="flex items-start justify-between gap-3 mb-5 pt-1">
                    <div
                      className={
                        pole.image && !pole.logo
                          ? "h-16 w-28 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs shrink-0"
                          : "h-16 max-w-[165px] flex items-center justify-start overflow-hidden"
                      }
                    >
                      <img
                        src={pole.logo ?? pole.image}
                        alt={pole.title}
                        loading="lazy"
                        className={
                          pole.image && !pole.logo
                            ? "h-full w-full object-cover"
                            : "h-14 w-auto max-w-full object-contain"
                        }
                      />
                    </div>
                    <span className="av-outline-num text-4xl font-medium leading-none select-none">
                      {pole.num}
                    </span>
                  </div>

                  <span
                    className={`self-start px-3 py-1 rounded-full border text-[10.5px] font-bold uppercase tracking-[0.14em] ${badgeClass}`}
                  >
                    {isEn && en ? en.tag : pole.tag}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#072347] leading-tight">
                    {isEn && en ? en.title : pole.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {isEn && en ? en.subtitle : pole.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 flex-1 line-clamp-4">
                    {isEn && en ? en.description : pole.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    {(isEn && en ? en.highlights : pole.highlights).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <Link
                      href={pole.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072347] group-hover:text-[#0077CC] transition-colors"
                    >
                      <span>{isEn ? "Explore department" : "Explorer ce département"}</span>
                      <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 h-[3px] w-full bg-gradient-to-r ${barClass} origin-left scale-x-[0.18] group-hover:scale-x-100 transition-transform duration-500`}
                  />
                </article>
              </ScrollReveal>
            );
          })}

          {/* 6e carte : Impact terrain & Partenaires */}
          <ScrollReveal delay={180} className="h-full">
            <article className="relative h-full rounded-3xl bg-gradient-to-br from-[#072347] via-[#0B2E5B] to-[#0E3F73] text-white border border-white/15 p-7 sm:p-8 shadow-[0_30px_60px_-18px_rgba(7,35,71,0.28)] flex flex-col justify-between overflow-hidden">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDE047]">
                  {isEn ? `Field impact · Since ${ORG.foundedYear}` : `Impact terrain · Depuis ${ORG.foundedYear}`}
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
                  {isEn
                    ? "Concrete results close to families."
                    : "Des résultats concrets au plus près des familles."}
                </h2>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {(isEn ? STATS_EN : liveStatsFr).map((stat) => (
                    <div
                      key={stat.value}
                      className="rounded-2xl bg-white/8 border border-white/12 p-3"
                    >
                      <p className="font-display text-lg font-bold text-[#FDE047]">{stat.value}</p>
                      <p className="text-[11px] text-slate-200/85 mt-0.5 leading-snug">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  {isEn ? "Financial partners" : "Partenaires financiers"}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {partners.map((p) => (
                    <span
                      key={p.id}
                      className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#FDE047]"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>
                <Link
                  href="/a-propos#realisations"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FDE047] hover:underline"
                >
                  <span>
                    {isEn
                      ? "Explore our 2008–2026 timeline & partners"
                      : "Voir nos 18 ans de réalisations (2008 → 2026)"}
                  </span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. NOS ENGAGEMENTS / VISIONS */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 av-section-sky overflow-hidden">
        <div className="av-dots-pattern absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1200px] mx-auto">
          <ScrollReveal>
            <header className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
              <span className="av-eyebrow text-[#16A34A]">
                {isEn ? "Our ecological mission" : "Notre mission écologique"}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#072347] tracking-tight leading-tight">
                {isEn ? "Sort today, value tomorrow." : "Trier aujourd'hui, valoriser demain."}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {isEn
                  ? "Based in Douala (Logbessou Sodikombo), ECO VEDES focuses on three sustainable pillars for the community."
                  : "Basée à Douala (Logbessou Sodikombo), l'initiative ECO VEDES concentre ses actions autour de trois piliers durables pour la communauté."}
              </p>
            </header>
          </ScrollReveal>

          <div className="relative py-4">
            <svg
              className="hidden md:block absolute top-1/2 left-0 w-full h-56 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 1200 260"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="av-curve" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#16A34A" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#0077CC" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#EAB308" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M 60 175 C 260 65, 410 65, 600 165 C 790 265, 950 250, 1140 155"
                stroke="url(#av-curve)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="200" cy="115" r="5" fill="#16A34A" />
              <circle cx="600" cy="165" r="5" fill="#0077CC" />
              <circle cx="1000" cy="200" r="5" fill="#EAB308" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7">
              {VISIONS.map((vision, idx) => {
                const enV = VISION_EN[idx];
                const cardTop =
                  idx === 0
                    ? "border-t-4 border-t-[#16A34A]"
                    : idx === 1
                    ? "border-t-4 border-t-[#0077CC]"
                    : "border-t-4 border-t-[#EAB308]";
                const iconBg =
                  idx === 0
                    ? "from-[#DCFCE7] to-white text-[#15803D] ring-[#16A34A]/15"
                    : idx === 1
                    ? "from-[#DBEAFE] to-white text-[#0077CC] ring-[#0077CC]/15"
                    : "from-[#FEF9C3] to-white text-[#B45309] ring-[#EAB308]/20";
                return (
                  <ScrollReveal key={vision.num} delay={idx * 100} className="h-full">
                    <article
                      className={`relative h-full bg-white/95 backdrop-blur-xs rounded-3xl border border-slate-200/90 ${cardTop} p-8 sm:p-9 text-center shadow-[0_14px_34px_-10px_rgba(7,35,71,0.12)] hover:-translate-y-2 transition-all duration-400`}
                    >
                      <span className="absolute top-5 right-6 font-display text-sm font-bold text-[#072347]/40">
                        {vision.num}
                      </span>
                      <div
                        className={`w-18 h-18 mx-auto mb-6 rounded-full bg-gradient-to-br ${iconBg} ring-8 flex items-center justify-center shadow-sm`}
                      >
                        <VisionIcon kind={vision.icon} />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#072347]">
                        {isEn && enV ? enV.title : vision.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {isEn && enV ? enV.description : vision.description}
                      </p>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOS SERVICES ECO VEDES */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 bg-gradient-to-br from-[#072347] via-[#0A2E5C] to-[#0D3E73] text-white overflow-hidden isolate">
        <div className="av-hero-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 bottom-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.18)_0%,transparent_65%)] blur-xl -z-10"
        />

        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <header className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
              <span className="av-eyebrow text-[#FACC15]">
                {isEn ? "Professional services" : "Services professionnels"}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
                {isEn
                  ? "ECO VEDES serving households, businesses, and events."
                  : "ECO VEDES au service des ménages, entreprises et événements."}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200/80 leading-relaxed">
                {isEn
                  ? "A trained, equipped, and responsive team in Douala keeping your spaces clean, healthy, and protected year-round."
                  : "Une équipe formée, équipée et réactive à Douala pour garder vos espaces propres, sains et protégés toute l'année."}
              </p>
            </header>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECO_SERVICES.map((svc, idx) => {
              const enS = SERVICE_EN[svc.id];
              return (
                <ScrollReveal key={svc.id} delay={(idx % 3) * 80} className="h-full">
                  <article className="group h-full rounded-3xl bg-white/[0.06] border border-white/12 p-7 backdrop-blur-xs hover:bg-white/[0.1] hover:border-[#FACC15]/45 hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#16A34A]/25 text-[#86EFAC] border border-[#16A34A]/35">
                        {isEn && enS ? enS.category : svc.category}
                      </span>
                      <span className="font-display text-lg font-semibold text-[#FACC15]/75">
                        {svc.num}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {isEn && enS ? enS.title : svc.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200/80 flex-1">
                      {isEn && enS ? enS.shortDesc : svc.shortDesc}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-slate-300/80">{isEn && enS ? enS.target : svc.target}</span>
                      <Link
                        href={`/services#${svc.id}`}
                        className="font-semibold text-[#FDE047] hover:underline"
                      >
                        {isEn ? "Details →" : "Détails →"}
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={120}>
            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="av-btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-[15px] font-semibold"
              >
                <span>
                  {isEn
                    ? "See all services & 5-stream sorting"
                    : "Voir tous nos services & le tri 5 flux"}
                </span>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. NOS ACTIONS & PUBLICATIONS PHARES */}
      {featuredPost && (
        <section className="relative py-24 sm:py-32 px-5 sm:px-8 av-section-sun">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <header className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
                <span className="av-eyebrow text-[#0077CC]">
                  {isEn ? "News & Fieldwork" : "Actualités & Terrain"}
                </span>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#072347] tracking-tight leading-tight">
                  {isEn
                    ? "Our latest publications & campaigns."
                    : "Nos dernières publications & campagnes."}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-600">
                  {isEn
                    ? "Follow daily life at AC-VEDES, our ECO VEDES clean-up campaigns, health centers, and L.I.C JEUX activities."
                    : "Suivez au quotidien la vie d'AC-VEDES, nos campagnes de salubrité ECO VEDES et nos animations L.I.C JEUX."}
                </p>
              </header>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-7 items-stretch">
              <ScrollReveal direction="left" className="h-full">
                <article className="group relative h-full min-h-[440px] rounded-3xl overflow-hidden shadow-[0_24px_50px_-15px_rgba(7,35,71,0.28)] flex flex-col justify-end p-7 sm:p-9 text-white">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#072347] via-[#072347]/70 to-transparent"
                  />
                  <span className="relative z-10 self-start mb-auto px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#072347] text-xs font-bold uppercase tracking-wider shadow-sm">
                    {isEn ? "Featured" : "Action phare"} · {featuredPost.category}
                  </span>

                  <div className="relative z-10 mt-8">
                    <p className="text-xs font-medium text-[#FDE047] uppercase tracking-wider">
                      {formatDateFr(featuredPost.date)}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                      {featuredPost.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
                      {featuredPost.excerpt}
                    </p>
                    <div className="mt-6">
                      <Link
                        href="/actualites"
                        className="av-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
                      >
                        <span>{isEn ? "Read full post" : "Lire l'actualité"}</span>
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>

              <div className="flex flex-col gap-5 justify-between">
                {recentPosts.map((post, idx) => (
                  <ScrollReveal key={post.id} direction="right" delay={idx * 90}>
                    <article className="group bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-[0_8px_24px_-10px_rgba(7,35,71,0.1)] hover:border-[#0077CC]/45 hover:-translate-y-1 transition-all flex gap-4 sm:gap-5 items-center">
                      <Link
                        href="/actualites"
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#0077CC]">
                          <span>{post.category}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 font-normal normal-case">
                            {formatDateFr(post.date)}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-[#072347] leading-snug line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <Link
                          href="/actualites"
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#072347] group-hover:text-[#16A34A] transition-colors"
                        >
                          {isEn ? "Discover" : "Découvrir"}
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal delay={120}>
              <div className="mt-10 text-center">
                <Link
                  href="/actualites"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-[#072347] border border-slate-300 bg-white hover:border-[#0077CC] hover:bg-slate-50 transition-all"
                >
                  {isEn
                    ? `View all publications (${allPosts.length})`
                    : `Voir toutes les publications (${allPosts.length})`}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 5b. NOS PARTENAIRES OFFICIELS (LOGOS DYNAMIQUES) */}
      {partners.length > 0 && (
        <section className="py-16 sm:py-20 px-5 sm:px-8 av-section-eco border-t border-slate-200/70">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <header className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
                <span className="av-eyebrow text-[#16A34A]">
                  {isEn ? "Our Partners" : "Nos partenaires"}
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-[#072347]">
                  {isEn
                    ? "They trust and support AC-VEDES."
                    : "Ils font confiance et soutiennent AC-VEDES."}
                </h2>
              </header>
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {partners.map((partner) => {
                const cardInner = (
                  <div className="h-full bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-[#0077CC]/40 transition-all flex flex-col items-center justify-center text-center gap-3">
                    {partner.logo ? (
                      <div className="h-20 w-full flex items-center justify-center">
                        <img
                          src={partner.logo}
                          alt={`Logo ${partner.name}`}
                          loading="lazy"
                          className="max-h-20 max-w-[180px] w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#072347] to-[#0077CC] text-[#FDE047] flex items-center justify-center font-display text-lg font-bold tracking-wide shadow-xs">
                        {partner.name.slice(0, 6)}
                      </div>
                    )}
                    <div>
                      <p className="font-display text-base font-bold text-[#072347]">
                        {partner.name}
                      </p>
                      <p className="text-[11.5px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                        {partner.role}
                      </p>
                    </div>
                  </div>
                );

                return partner.website ? (
                  <a
                    key={partner.id}
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {cardInner}
                  </a>
                ) : (
                  <div key={partner.id} className="h-full">
                    {cardInner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 6. CTA FINAL + CODE MARCHAND */}
      <section className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#072347] text-white text-center overflow-hidden isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-white/8 -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[820px] rounded-full border border-white/5 -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.16)_0%,transparent_65%)] blur-xl -z-10"
        />

        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 rounded-full bg-[#FACC15]/12 border border-[#FACC15]/35 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE047]">
              <span className="relative w-2 h-2 rounded-full bg-[#FACC15] text-[#FACC15] av-ping-dot" />
              {isEn ? "Support AC-VEDES & ECO VEDES" : "Soutenez AC-VEDES & ECO VEDES"}
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
              {isEn ? (
                <>
                  Together, let&apos;s make <span className="text-[#FACC15]">Cameroon cleaner</span> and more united.
                </>
              ) : (
                <>
                  Ensemble, rendons <span className="text-[#FACC15]">Douala plus propre</span> et plus solidaire.
                </>
              )}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-200/85 leading-relaxed">
              {isEn
                ? "Need a cleaning team, household waste collection, L.I.C JEUX event animation, or want to support our health and youth centers?"
                : "Besoin d'une équipe de nettoyage, d'un abonnement pré-collecte des ordures, d'une animation L.I.C JEUX ou envie de soutenir nos actions sur le terrain ?"}
            </p>

            <div className="mt-7 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-5 px-6 py-4 rounded-2xl bg-white/8 border border-[#FACC15]/35 backdrop-blur-sm">
              <span className="text-xs uppercase tracking-widest text-slate-300">
                {isEn ? "Mobile Money Merchant Code" : "Code Marchand Mobile Money"}
              </span>
              <span className="font-display text-2xl font-bold text-[#FDE047] tracking-wider">
                {ORG.merchantCode}
              </span>
              <span className="text-xs text-slate-300">
                WhatsApp : <strong className="text-white">{ORG.whatsappDisplay}</strong> ({ORG.merchantName})
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={waEco}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-[15px] font-semibold"
              >
                <span>{isEn ? "Message on WhatsApp" : "Écrire sur WhatsApp"}</span>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <Link
                href="/soutenir"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-[15px] font-semibold text-white bg-white/6 border border-white/28 hover:bg-white/14 transition-all"
              >
                {isEn ? "How to contribute" : "Comment contribuer"}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
