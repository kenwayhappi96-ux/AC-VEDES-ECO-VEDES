import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Services ECO VEDES — Pré-collecte, Tri & Nettoyage à Douala",
  description:
    "Pré-collecte triée en 5 flux (500 ménages à Douala), nettoyage professionnel, désinfection, dératisation, désinsectisation et ECO VEDES AFTER.",
  alternates: { canonical: "/services" },
};
import { ScrollReveal } from "@/components/scroll-reveal";
import { ECO_SERVICES, ORG, SORTING_STREAMS, buildWhatsAppUrl } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        kicker="ECO VEDES • Hygiène • Salubrité • Assainissement"
        title="Des services professionnels pour un environnement sain."
        subtitle="Nettoyage, désinfection, dératisation, désinsectisation, remise en état après événement (ECO VEDES AFTER) et pré-collecte triée des ordures à Douala."
        breadcrumb="ECO VEDES"
      />

      {/* Grille des 6 services */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 av-section-eco">
        <div className="max-w-[1200px] mx-auto">
          <header className="max-w-2xl mx-auto text-center mb-14">
            <span className="av-eyebrow text-[#16A34A]">Nos prestations</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
              6 solutions concrètes pour les ménages, bureaux et quartiers.
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECO_SERVICES.map((svc, idx) => {
              const waLink = buildWhatsAppUrl(
                `Bonjour ECO VEDES, je souhaite un devis pour le service : ${svc.title}.`
              );
              return (
                <ScrollReveal key={svc.id} delay={(idx % 3) * 80} className="h-full">
                  <article
                    id={svc.id}
                    className="group relative h-full bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-xs hover:-translate-y-1.5 hover:border-[#16A34A]/50 hover:shadow-lg transition-all flex flex-col scroll-mt-28 overflow-hidden"
                  >
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#DCFCE7] text-[#15803D]">
                      {svc.category}
                    </span>
                    <span className="av-outline-num text-3xl font-medium">{svc.num}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#072347]">
                    {svc.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{svc.shortDesc}</p>

                  <ul className="mt-5 space-y-2 text-xs text-slate-600 flex-1">
                    {svc.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m5 12 5 5L20 7" />
                        </svg>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072347] hover:text-[#16A34A] transition-colors"
                    >
                      Demander un devis →
                    </a>
                    <Link
                      href={`/contact?service=${svc.id}`}
                      className="text-xs font-medium text-slate-500 hover:text-[#0077CC]"
                    >
                      Formulaire
                    </Link>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute left-0 bottom-0 h-[3px] w-full bg-gradient-to-r from-[#16A34A] to-[#0077CC] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  />
                </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collecte triée en 5 flux */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 av-section-sun">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
          <div>
            <span className="av-eyebrow text-[#0077CC]">Collecte triée</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347] leading-tight">
              Nos tricycles ECO VEDES collectent et valorisent 5 flux de déchets.
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Pour éviter que les ordures ne finissent dans les rues et caniveaux de Douala, nous organisons la pré-collecte sélective directement dans les quartiers.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SORTING_STREAMS.map((stream) => (
                <div
                  key={stream.name}
                  className="rounded-2xl bg-white border border-slate-200 p-4 flex items-start gap-3"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full mt-1 shrink-0"
                    style={{ backgroundColor: stream.color }}
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#072347]">{stream.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{stream.examples}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white p-3 shadow-lg">
            <img
              src="/images/collecte-triee-tricycle.jpeg"
              alt="Équipe ECO VEDES avec tricycle de collecte triée en 5 bacs"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Campagnes citoyennes & Partenariat Ville de Douala */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1200px] mx-auto">
          <header className="max-w-2xl mx-auto text-center mb-12">
            <span className="av-eyebrow text-[#0077CC]">Partenariat Ville de Douala &amp; Quartiers</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
              Sensibilisation dans les écoles &amp; pré-collecte à Sodikombo PK13.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              En collaboration avec la <strong>Communauté Urbaine de Douala (CUD)</strong> et <strong>VESA Sodikombo PK13 Bassa</strong>, nous formons les jeunes au tri et accompagnons les ménages pour seulement <strong>2 000 FCFA / mois</strong>.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col">
              <img
                src="/images/ecovedes-ville-douala-tri.jpeg"
                alt="Campagne AC-VEDES et Ville de Douala — Éduquer les élèves et les jeunes au tri des déchets"
                className="w-full h-auto rounded-2xl object-contain bg-slate-50"
              />
              <div className="mt-4 px-1">
                <h3 className="font-display text-lg font-semibold text-[#072347]">
                  Éducation au tri dans les écoles (AC-VEDES × Ville de Douala)
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Ateliers, clubs environnementaux et bons gestes citoyens pour former une génération responsable.
                </p>
              </div>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
              <img
                src="/images/ecovedes-precollecte-sodikombo.jpeg"
                alt="Sensibilisation pré-collecte Sodikombo PK13 Bassa — Contribution 2000 FCFA par mois"
                className="w-full h-auto rounded-2xl object-contain bg-slate-50"
              />
              <div className="mt-4 px-1 space-y-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#072347]">
                    Pré-collecte Sodikombo PK13 Bassa (2 000 FCFA / mois)
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    Rejoignez le mouvement citoyen AC-VEDES &amp; VESA ou soutenez-nous en matériel (gants, brouettes, sacs, bottes, pelles).
                  </p>
                </div>
                <a
                  href="https://chat.whatsapp.com/F5FazoOqfkhGLyDtL269vm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#15803D] hover:underline"
                >
                  Rejoindre le groupe WhatsApp citoyen Sodikombo →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Aperçu de la future Application ECO VEDES (Gestion des ordures) */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-[#072347] text-white">
        <div className="max-w-[1100px] mx-auto rounded-3xl bg-white/[0.06] border border-white/15 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FACC15]/15 border border-[#FACC15]/35 text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
              Bientôt disponible · Application Mobile &amp; PWA
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-semibold leading-tight">
              Application ECO VEDES : gérez la collecte de vos ordures depuis votre téléphone.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-200/85 leading-relaxed">
              Dans la prochaine étape de notre plateforme digitale, les ménages et commerces de Douala pourront demander un passage de collecte, suivre les tournées de tri et régler leur abonnement en 1 clic via Mobile Money (Code Marchand <strong>{ORG.merchantCode}</strong>).
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-200/90">
              <li>• Demande de ramassage ponctuel ou abonnement mensuel par quartier</li>
              <li>• Signalement photo d'un dépôt sauvage ou besoin de nettoyage après événement</li>
              <li>• Suivi du passage de l'agent ECO VEDES et reçu numérique instantané</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact?service=pre-collecte"
                className="av-btn-primary px-6 py-3.5 rounded-full text-sm font-semibold"
              >
                S'inscrire à la pré-collecte
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Bonjour ECO VEDES, je souhaite m'abonner à la pré-collecte des ordures dans mon quartier à Douala."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                WhatsApp : {ORG.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 p-2.5">
            <img
              src="/images/equipe-rue-nettoyage.jpeg"
              alt="Équipe de nettoyage professionnel ECO VEDES à Douala"
              className="w-full h-80 object-cover rounded-xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
