import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "L'Association AC-VEDES — Depuis 2008 au Cameroun",
  description:
    "Découvrez AC-VEDES, ses 5 départements (ECO VEDES, L.I.C, Centres de Santé La Persévérance, Centre sportif Logbessou, Crèche Le Ciel Bleu & forage), ses valeurs et ses partenaires CIELO, AFAM, MEU, EEC.",
  alternates: { canonical: "/a-propos" },
};
import { ScrollReveal } from "@/components/scroll-reveal";
import { HistoryTimeline } from "@/components/history-timeline";
import { fetchCrecheAndGreeting } from "@/lib/supabase-server";
import {
  IMPACT_STATS,
  ORG,
  PARTNERS,
  POLES,
  VALUES,
  buildWhatsAppUrl,
} from "@/lib/data";

export const dynamic = "force-dynamic";

function anchorIdForPole(slug: string): string {
  switch (slug) {
    case "eco-vedes":
      return "pole-eco";
    case "lic-jeux":
      return "pole-lic";
    case "sante-perseverance":
      return "pole-sante";
    case "centre-sportif":
      return "pole-sport";
    default:
      return "pole-creche";
  }
}

export default async function AProposPage() {
  const { partners } = await fetchCrecheAndGreeting();
  const waHref = buildWhatsAppUrl(
    "Bonjour AC-VEDES, je souhaite en savoir plus sur votre association, devenir volontaire ou soutenir vos projets."
  );

  return (
    <div>
      <PageHero
        kicker={`Association de volontaires depuis ${ORG.foundedYear}`}
        title="AC-VEDES : au plus près des enfants, des familles et des quartiers."
        subtitle={ORG.fullName}
        breadcrumb="L'Association"
      />

      {/* Qui sommes-nous + Fiche officielle */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 av-section-sun">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="av-eyebrow text-[#0077CC]">Qui sommes-nous ?</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#072347] leading-tight">
              Chaque enfant, chaque famille et chaque quartier mérite de vivre dans de bonnes conditions.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              <strong>AC-VEDES</strong> est une association de volontaires camerounais. Depuis{" "}
              <strong>{ORG.foundedYear}</strong>, nous agissons pour l'éducation, la santé, la promotion des droits des enfants et l'équilibre social.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Notre conviction est simple : chaque enfant, chaque famille et chaque quartier mérite de vivre dans de bonnes conditions. Nous la mettons en pratique sur le terrain, au plus près des gens — à Douala, à Olembé et dans le Mbam-et-Kim.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              {IMPACT_STATS.map((stat, idx) => {
                const statStyle =
                  idx === 0
                    ? "bg-[#EFF6FF] border-[#0077CC]/30 text-[#005999]"
                    : idx === 1
                    ? "bg-[#F0FDF4] border-[#16A34A]/30 text-[#15803D]"
                    : idx === 2
                    ? "bg-[#FEFCE8] border-[#EAB308]/40 text-[#92400E]"
                    : "bg-[#072347] border-[#072347] text-[#FDE047]";
                return (
                  <div
                    key={stat.value}
                    className={`rounded-2xl border p-4 shadow-xs ${statStyle}`}
                  >
                    <p className="font-display text-xl sm:text-2xl font-bold">
                      {stat.value}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        idx === 3 ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-[0_24px_50px_-18px_rgba(7,35,71,0.2)] p-3">
            <img
              src="/images/fiche-ecovedes.jpeg"
              alt="Présentation officielle AC-VEDES et ECO VEDES"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Arborescence historique interactive 2008 → 2026 */}
      <HistoryTimeline />

      {/* Nos 5 départements et nos actions */}
      <section id="departements" className="relative py-20 sm:py-24 px-5 sm:px-8 av-section-sky scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          <header className="max-w-2xl mx-auto text-center mb-14">
            <span className="av-eyebrow text-[#16A34A]">Nos départements et nos actions</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
              Cinq départements complémentaires sur le terrain.
            </h2>
          </header>

          <div className="space-y-8">
            {POLES.map((pole, idx) => {
              const borderAccent =
                pole.accent === "eco"
                  ? "border-l-[#16A34A] from-[#F0FDF4]/70"
                  : pole.accent === "lic"
                  ? "border-l-[#EAB308] from-[#FEFCE8]/80"
                  : pole.accent === "sante"
                  ? "border-l-[#DC2626] from-[#FEF2F2]/60"
                  : pole.accent === "sport"
                  ? "border-l-[#0077CC] from-[#EFF6FF]/80"
                  : "border-l-[#0284C7] from-[#E0F2FE]/70";
              return (
              <ScrollReveal key={pole.slug} delay={(idx % 2) * 80}>
                <article
                  id={anchorIdForPole(pole.slug)}
                  className={`bg-gradient-to-r ${borderAccent} via-white to-white rounded-3xl border border-slate-200 border-l-4 p-7 sm:p-10 shadow-[0_14px_34px_-14px_rgba(7,35,71,0.14)] grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-center scroll-mt-28`}
                >
                <div
                  className={
                    pole.image
                      ? "rounded-2xl border border-slate-200/80 flex items-center justify-center h-52 sm:h-56 overflow-hidden"
                      : "flex items-center justify-center h-44 sm:h-48 overflow-hidden p-2"
                  }
                >
                  <img
                    src={pole.image ?? pole.logo}
                    alt={pole.title}
                    loading="lazy"
                    className={
                      pole.image
                        ? "w-full h-full object-cover"
                        : "h-36 sm:h-44 w-auto max-w-full object-contain"
                    }
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0077CC]">
                    <span>
                      {pole.num} · {pole.tag}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500 font-medium normal-case tracking-normal">
                      {pole.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#072347]">
                    {pole.title}
                  </h3>
                  <p className="text-sm font-medium text-[#16A34A] mt-1">{pole.subtitle}</p>
                  <p className="mt-4 text-slate-600 leading-relaxed">{pole.description}</p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {pole.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl bg-[#FAFAF7] border border-slate-200/80 px-3.5 py-2.5 text-xs font-medium text-[#072347]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                    <span className="text-slate-500">
                      Contact direct : <strong className="text-[#072347]">{pole.phone}</strong>
                    </span>
                    <Link
                      href={
                        pole.slug === "eco-vedes"
                          ? "/services"
                          : pole.slug === "ciel-bleu"
                          ? "/creche"
                          : pole.slug === "sante-perseverance"
                          ? "/sante"
                          : "/contact"
                      }
                      className="font-semibold text-[#0077CC] hover:underline"
                    >
                      {pole.slug === "eco-vedes"
                        ? "Voir les services ECO VEDES →"
                        : pole.slug === "ciel-bleu"
                        ? "Voir les tarifs & inscriptions Crèche →"
                        : "Soutenir ou contacter ce département →"}
                    </Link>
                  </div>
                </div>
              </article>
              </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nos valeurs (section habillée Bleu Nuit & Jaune AC-VEDES) */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8 bg-gradient-to-br from-[#072347] via-[#0B3569] to-[#0E4A7D] text-white overflow-hidden isolate">
        <div className="av-hero-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="max-w-[1200px] mx-auto">
          <header className="max-w-2xl mx-auto text-center mb-14">
            <span className="av-eyebrow text-[#FACC15]">Nos valeurs</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-white">
              Les principes qui guident chacune de nos actions.
            </h2>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <article
                key={val.num}
                className="bg-white/[0.08] backdrop-blur-xs rounded-3xl border border-white/15 hover:border-[#FACC15]/50 transition-colors p-7 flex flex-col"
              >
                <span className="font-display text-3xl font-bold text-[#FACC15]">{val.num}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white leading-snug">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-200/85 leading-relaxed flex-1">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Nos partenaires & Direction */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 av-section-eco border-t border-slate-200/80">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
          <div>
            <span className="av-eyebrow text-[#16A34A]">Nos partenaires</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
              Merci à ceux qui rendent nos actions possibles.
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Un merci tout particulier à nos partenaires financiers qui rendent notre travail possible :{" "}
              <strong>CIELO</strong>, <strong>AFAM</strong>, <strong>MEU</strong> et <strong>EEC</strong>. Merci aussi aux écoles, aux paroisses, aux mairies (en particulier la <strong>Mairie de Bangangté</strong> et son maire <strong>Mr Eric Aimée NIAT</strong>), aux entreprises, aux familles et aux bienfaiteurs qui nous soutiennent depuis {ORG.foundedYear}.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-4 shadow-xs"
                >
                  {partner.logo ? (
                    <div className="w-20 h-16 rounded-xl bg-slate-50 border border-slate-100 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={partner.logo}
                        alt={`Logo ${partner.name}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[#072347] text-[#FDE047] flex items-center justify-center font-display text-sm font-bold shrink-0">
                      {partner.name.slice(0, 5)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-[#072347] truncate">
                      {partner.name}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug">{partner.role}</p>
                    {partner.website && (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-1 text-[11px] font-semibold text-[#0077CC] hover:underline"
                      >
                        Site web →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {PARTNERS.community.map((group) => (
                <span
                  key={group}
                  className="px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#0077CC]/20 text-xs font-semibold text-[#072347]"
                >
                  {group}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#072347] text-white p-8 space-y-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDE047]">
              Direction &amp; Contact officiel
            </span>
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">
                {ORG.presidentName}
              </h3>
              <p className="text-sm text-slate-300 mt-1">{ORG.presidentRole}</p>
            </div>
            <div className="space-y-2.5 text-sm text-slate-200 pt-2 border-t border-white/15">
              <p>
                Téléphone :{" "}
                <strong className="text-white">
                  {ORG.phonePresident1} / {ORG.phonePresident2}
                </strong>
              </p>
              <p>
                E-mail :{" "}
                <a href={`mailto:${ORG.email}`} className="text-[#FDE047] hover:underline font-medium">
                  {ORG.email}
                </a>
              </p>
              <p>
                ECO VEDES : <strong className="text-white">{ORG.phoneEco}</strong>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn-primary px-6 py-3 rounded-full text-sm font-semibold"
              >
                Écrire sur WhatsApp
              </a>
              <Link
                href="/soutenir"
                className="px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                Soutenir AC-VEDES
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
