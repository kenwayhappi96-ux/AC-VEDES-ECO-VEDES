import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ORG, buildWhatsAppUrl } from "@/lib/data";
import { fetchCrecheAndGreeting } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Crèche-Garderie Le Ciel Bleu — Logbessou, Douala | AC-VEDES",
  description:
    "Inscriptions 2026–2027 ouvertes à la Crèche-Garderie Le Ciel Bleu (Logbessou après Carrefour Bangou, Douala 5e) : Crèche (3 mois–3 ans), Garderie (2–6 ans) et Halte-garderie. Paiement en 3 tranches & Orange Money accepté.",
  alternates: { canonical: "/creche" },
};

const FORMULA_STYLES = [
  {
    color: "from-[#E0F2FE] via-white to-white border-[#0284C7]/30",
    bar: "from-[#0284C7] to-[#38BDF8]",
    tagClass: "bg-[#E0F2FE] text-[#0369A1]",
  },
  {
    color: "from-[#FEF9C3]/85 via-white to-white border-[#EAB308]/35",
    bar: "from-[#EAB308] to-[#FACC15]",
    tagClass: "bg-[#FEF9C3] text-[#92400E]",
  },
  {
    color: "from-[#DCFCE7]/80 via-white to-white border-[#16A34A]/30",
    bar: "from-[#16A34A] to-[#0077CC]",
    tagClass: "bg-[#DCFCE7] text-[#15803D]",
  },
];

export default async function CrechePage() {
  const { creche } = await fetchCrecheAndGreeting();
  const waInscrire = buildWhatsAppUrl(
    "Bonjour AC-VEDES, je souhaite inscrire mon enfant ou visiter la Crèche-Garderie Le Ciel Bleu à Logbessou."
  );

  return (
    <div>
      <PageHero
        kicker={creche.statusBadge}
        title="Crèche-Garderie Le Ciel Bleu."
        subtitle="Là où les tout-petits grandissent en confiance : accueil chaleureux, éveil éducatif, repas équilibrés et sécurité au cœur de Logbessou, Douala 5e."
        breadcrumb="Crèche Le Ciel Bleu"
      />

      {/* Présentation + Visuel réel */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/images/logo-ciel-bleu.png"
                  alt="Logo Crèche-Garderie Le Ciel Bleu"
                  className="h-20 w-auto object-contain"
                />
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FEF9C3] border border-[#EAB308]/40 text-[11px] font-bold uppercase tracking-wider text-[#92400E]">
                    Places disponibles
                  </span>
                  <p className="text-xs text-slate-600 mt-1">
                    Encadrement AC-VEDES · Soutenu par CIELO, AFAM &amp; Région Grand Est France
                  </p>
                </div>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#072347] leading-tight">
                Un cadre lumineux, propre et sécurisé pour {creche.capacity}.
              </h2>

              <p className="text-slate-600 leading-relaxed">
                Située à <strong>{creche.location}</strong>, la Crèche-Garderie{" "}
                <strong>Le Ciel Bleu</strong> accompagne les familles avec une équipe d&apos;éducatrices qualifiées et bienveillantes. L&apos;hygiène des locaux est rigoureusement suivie par notre département <strong>ECO VEDES</strong>.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="rounded-2xl bg-white border border-[#0284C7]/25 p-4 shadow-xs">
                  <p className="font-display text-lg sm:text-xl font-bold text-[#0369A1]">
                    {creche.hours}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Horaires d&apos;accueil</p>
                </div>
                <div className="rounded-2xl bg-white border border-[#16A34A]/25 p-4 shadow-xs">
                  <p className="font-display text-lg sm:text-xl font-bold text-[#15803D]">
                    {creche.capacity}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Suivi attentif &amp; personnalisé</p>
                </div>
                <div className="rounded-2xl bg-[#072347] text-white p-4 shadow-xs col-span-2 sm:col-span-1">
                  <p className="font-display text-lg sm:text-xl font-bold text-[#FDE047]">
                    3 tranches
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">Paiement flexible &amp; Orange Money</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={waInscrire}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="av-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold"
                >
                  <span>Inscrire mon enfant sur WhatsApp</span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <Link
                  href="/contact?service=creche"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#072347] bg-white border border-slate-300 hover:border-[#0077CC] transition-colors"
                >
                  Planifier une visite
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 p-3 shadow-[0_24px_50px_-18px_rgba(7,35,71,0.2)]">
              <img
                src={creche.gallery[0]?.src ?? "/images/creche-batiment-equipe.jpeg"}
                alt="Bâtiment et salle d'éveil de la Crèche-Garderie Le Ciel Bleu à Logbessou"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Formules d'accueil (dynamiques depuis Supabase) */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-sun">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <header className="max-w-2xl mx-auto text-center mb-14">
              <span className="av-eyebrow text-[#0077CC]">Nos formules d&apos;accueil</span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
                Une solution adaptée à chaque âge et au rythme des parents.
              </h2>
            </header>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creche.formulas.map((f, idx) => {
              const st = FORMULA_STYLES[idx % FORMULA_STYLES.length];
              return (
                <ScrollReveal key={f.id} delay={idx * 90} className="h-full">
                  <article
                    className={`relative h-full bg-gradient-to-b ${st.color} rounded-3xl border p-7 sm:p-8 shadow-sm overflow-hidden flex flex-col`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${st.bar}`}
                    />
                    <div className="flex items-center justify-between mb-4 pt-1">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${st.tagClass}`}>
                        {f.badge}
                      </span>
                      <span className="av-outline-num text-3xl font-medium">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#072347]">{f.title}</h3>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-600 flex-1">
                      {f.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m5 12 5 5L20 7" />
                          </svg>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tarifs clairs (dynamiques depuis Supabase) */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-gradient-to-br from-[#072347] via-[#0B3569] to-[#0E4A7D] text-white relative overflow-hidden isolate">
        <div className="av-hero-grid absolute inset-0 -z-10 opacity-65" aria-hidden="true" />
        <div className="max-w-[1100px] mx-auto">
          <ScrollReveal>
            <header className="max-w-2xl mx-auto text-center mb-12">
              <span className="av-eyebrow text-[#FACC15]">Tarifs &amp; Inscriptions</span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-white">
                Des frais accessibles et un paiement souple pour les familles.
              </h2>
            </header>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white/[0.08] border border-white/15 p-7 backdrop-blur-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDE047]">
                Frais d&apos;inscription
              </p>
              <p className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
                {creche.registrationFee}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Dossier d&apos;inscription annuel pour l&apos;accueil de votre enfant.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-b from-[#FACC15]/20 to-white/[0.08] border-2 border-[#FACC15] p-7 backdrop-blur-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDE047]">
                Pension
              </p>
              <p className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#FDE047]">
                {creche.monthlyFee}
              </p>
              <p className="mt-2 text-sm text-slate-200">{creche.annualFee}</p>
            </div>

            <div className="rounded-3xl bg-white/[0.08] border border-white/15 p-7 backdrop-blur-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#86EFAC]">
                Règlement &amp; Contacts
              </p>
              <p className="mt-3 font-display text-xl font-bold text-white">
                {creche.paymentInfo}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Tél : <strong className="text-white">{creche.phones}</strong>
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a
              href={waInscrire}
              target="_blank"
              rel="noopener noreferrer"
              className="av-btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-semibold"
            >
              <span>Réserver une place sur WhatsApp ({ORG.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Galerie photos & affiches */}
      {creche.gallery.length > 0 && (
        <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-eco">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <header className="max-w-2xl mx-auto text-center mb-12">
                <span className="av-eyebrow text-[#16A34A]">En images</span>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
                  Découvrez la Crèche-Garderie Le Ciel Bleu.
                </h2>
              </header>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {creche.gallery.map((item, idx) => (
                <ScrollReveal key={`${item.src}-${idx}`} delay={(idx % 2) * 90}>
                  <figure className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="bg-slate-50 p-3">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-72 sm:h-80 object-contain rounded-2xl bg-white"
                      />
                    </div>
                    <figcaption className="px-5 py-4 text-xs sm:text-sm font-medium text-[#072347] border-t border-slate-100">
                      {item.caption}
                    </figcaption>
                  </figure>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
