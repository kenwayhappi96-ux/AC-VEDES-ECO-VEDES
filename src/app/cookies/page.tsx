import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Politique cookies & sécurité",
  description: "Gestion des cookies et mesures de sécurité du site officiel AC-VEDES.",
  alternates: { canonical: "/cookies" },
};
import { ORG } from "@/lib/data";

export default function CookiesPage() {
  return (
    <div>
      <PageHero
        kicker="Transparence & Sécurité"
        title="Politique cookies & sécurité."
        subtitle="Comprendre les cookies utilisés par le site AC-VEDES et les protections mises en place pour votre navigation."
        breadcrumb="Cookies & Sécurité"
      />

      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-11 shadow-xs space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              1. Qu'est-ce qu'un cookie ?
            </h2>
            <p className="mt-3">
              Un cookie est un petit fichier texte enregistré dans votre navigateur lors de votre visite. Il permet au site de mémoriser vos choix (comme votre langue FR/EN ou votre consentement) et de sécuriser l'accès à l'espace d'administration.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              2. Cookies utilisés sur ce site
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[#072347]">
                    <th className="py-2.5 pr-4 font-semibold">Nom / Stockage</th>
                    <th className="py-2.5 pr-4 font-semibold">Type</th>
                    <th className="py-2.5 font-semibold">Finalité</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 pr-4 font-mono text-xs">acvedes_cookie_consent_v1</td>
                    <td className="py-3 pr-4">Essentiel</td>
                    <td className="py-3">Mémorise votre choix sur le bandeau cookies.</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-mono text-xs">acvedes_lang_v1</td>
                    <td className="py-3 pr-4">Préférence</td>
                    <td className="py-3">Conserve votre langue choisie (Français ou Anglais).</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-mono text-xs">__Host-acvedes_admin / _csrf</td>
                    <td className="py-3 pr-4">Sécurité (Admin)</td>
                    <td className="py-3">Sécurise la session et les requêtes de l'espace réservé aux administrateurs.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              <strong>Aucun traceur publicitaire tiers</strong> n'est installé sur le site d'AC-VEDES.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              3. Sécurité technique
            </h2>
            <p className="mt-3">
              Toutes les pages sont servies en HTTPS avec politique de sécurité de contenu (CSP), protection contre le détournement de clic (<code>X-Frame-Options: DENY</code>) et cookies d'administration protégés <code>HttpOnly</code> + <code>SameSite=Lax</code>. Pour toute question sécurité, contactez{" "}
              <a href={`mailto:${ORG.email}`} className="text-[#0077CC] hover:underline">
                {ORG.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold">
            <Link href="/confidentialite" className="text-[#0077CC] hover:underline">
              Politique de confidentialité →
            </Link>
            <Link href="/mentions-legales" className="text-[#0077CC] hover:underline">
              Mentions légales →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
