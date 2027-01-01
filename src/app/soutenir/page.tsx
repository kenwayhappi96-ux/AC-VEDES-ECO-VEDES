import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Soutenir AC-VEDES & ECO VEDES — Code Marchand 913344",
  description:
    "Contribuez aux actions d'AC-VEDES au Cameroun (ECO VEDES, Centre de Santé La Persévérance Ma'a Jérusalem, Centre sportif Logbessou, Crèche & forage) via le Code Marchand 913344.",
  alternates: { canonical: "/soutenir" },
};
import { CopyCodeButton } from "@/components/copy-code-button";
import { ORG, buildWhatsAppUrl } from "@/lib/data";
import { fetchCrecheAndGreeting } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function SoutenirPage() {
  const { projects } = await fetchCrecheAndGreeting();
  const fundingProjects = projects.filter((p) => p.status === "funding");
  const waConfirm = buildWhatsAppUrl(
    `Bonjour AC-VEDES, je viens d'effectuer une contribution via le Code Marchand ${ORG.merchantCode} pour soutenir vos actions.`
  );

  return (
    <div>
      <PageHero
        kicker="Solidarité & Impact"
        title="Soutenez les actions d'AC-VEDES et ECO VEDES."
        subtitle="Chaque contribution finance le matériel de collecte triée, les campagnes d'assainissement de quartier et les activités éducatives pour les enfants."
        breadcrumb="Soutenir"
      />

      <section className="py-20 px-5 sm:px-8 av-section-sun">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 items-start">
          {/* Carte Code Marchand */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-md">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] text-xs font-bold uppercase tracking-wider">
              Contribution directe Mobile Money
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#072347]">
              Faire un don en 30 secondes depuis votre téléphone.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Utilisez le Code Marchand officiel de l'association ou transférez votre soutien sur notre numéro vérifié :
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAFAF7] border-2 border-[#FACC15] p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Code Marchand officiel
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#072347] tracking-wider">
                  {ORG.merchantCode}
                </p>
                <p className="mt-1 text-xs text-slate-500">Nom : {ORG.merchantName}</p>
                <div className="mt-4">
                  <CopyCodeButton value={ORG.merchantCode} label="Copier le code" />
                </div>
              </div>

              <div className="rounded-2xl bg-[#FAFAF7] border border-slate-200 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Numéro WhatsApp officiel
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#072347]">
                  {ORG.whatsappDisplay}
                </p>
                <p className="mt-1 text-xs text-slate-500">Douala — Logbessou Sodikombo</p>
                <div className="mt-4">
                  <CopyCodeButton value={ORG.whatsappDisplay} label="Copier le numéro" />
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waConfirm}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn-primary px-6 py-3.5 rounded-full text-sm font-semibold"
              >
                Confirmer ma contribution sur WhatsApp
              </a>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#072347] border border-slate-300 hover:bg-slate-50 transition-colors"
              >
                Devenir partenaire
              </Link>
            </div>
          </div>

          {/* À quoi sert votre don */}
          <div className="space-y-4">
            <div className="rounded-3xl bg-[#072347] text-white p-7 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#FDE047]">
                À quoi servent vos contributions ?
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#16A34A]/30 text-[#86EFAC] flex items-center justify-center text-xs font-bold shrink-0">
                    1
                  </span>
                  <span>
                    <strong className="text-white">ECO VEDES (500 ménages) :</strong> sacs de tri, équipements des 6 agents volontaires rémunérés et entretien des tricycles de pré-collecte.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#DC2626]/30 text-[#FCA5A5] flex items-center justify-center text-xs font-bold shrink-0">
                    2
                  </span>
                  <span>
                    <strong className="text-white">Centre de santé La Persévérance (Ma'a Jérusalem) :</strong> équipement médical des 10 pièces construites dans le Mbam-et-Kim pour rapprocher les soins des villages.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#FACC15]/25 text-[#FDE047] flex items-center justify-center text-xs font-bold shrink-0">
                    3
                  </span>
                  <span>
                    <strong className="text-white">Centre sportif &amp; Crèche-garderie (Logbessou) :</strong> sécurisation et éclairage du centre sportif, embellissement de la crèche Le Ciel Bleu et forage d'eau potable pour le quartier.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0077CC]/35 text-[#93C5FD] flex items-center justify-center text-xs font-bold shrink-0">
                    4
                  </span>
                  <span>
                    <strong className="text-white">Ludothèque L.I.C JEUX :</strong> livres, jeux éducatifs, fêtes de Noël et festivals de rue pour les enfants.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 flex items-center gap-4">
              <img
                src="/images/logo-acvedes.png"
                alt="Logo AC-VEDES"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <p className="font-display font-semibold text-[#072347]">
                  Transparence associative
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Toutes nos campagnes et actions financées sont publiées en photos sur notre page Actualités et Facebook officiel AC-VEDES.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aperçu direct des projets à la recherche de financement */}
      {fundingProjects.length > 0 && (
        <section className="py-16 sm:py-20 px-5 sm:px-8 av-section-sky border-t border-slate-200/70">
          <div className="max-w-[1100px] mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="av-eyebrow text-[#0077CC]">Projets à financer</span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-[#072347]">
                  Les projets qui recherchent actuellement un financement.
                </h2>
              </div>
              <Link
                href="/projets"
                className="av-btn-primary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold shrink-0 self-start sm:self-auto"
              >
                Voir tous nos projets ({projects.length}) →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {fundingProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FEF9C3] text-[#854D0E]">
                        Recherche de financement
                      </span>
                      <span className="text-slate-500 font-medium normal-case">
                        {proj.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-semibold text-[#072347]">
                      {proj.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-3">
                      {proj.summary}
                    </p>
                  </div>
                  <Link
                    href="/projets"
                    className="text-xs font-semibold text-[#0077CC] hover:underline self-start"
                  >
                    Voir les besoins détaillés &amp; soutenir →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
