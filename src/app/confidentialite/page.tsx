import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de protection des données personnelles d'AC-VEDES & ECO VEDES.",
  alternates: { canonical: "/confidentialite" },
};
import { ORG } from "@/lib/data";

export default function ConfidentialitePage() {
  return (
    <div>
      <PageHero
        kicker="Protection des données personnelles"
        title="Politique de confidentialité."
        subtitle="Comment AC-VEDES protège vos données personnelles dans le respect des lois applicables au Cameroun et des standards internationaux."
        breadcrumb="Confidentialité"
      />

      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-11 shadow-xs space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              1. Responsable du traitement
            </h2>
            <p className="mt-3">
              Les données éventuellement transmises via ce site sont traitées sous la responsabilité de{" "}
              <strong>{ORG.name}</strong> ({ORG.fullName}), représentée par{" "}
              <strong>{ORG.presidentName}</strong>, joignable à{" "}
              <a href={`mailto:${ORG.email}`} className="text-[#0077CC] hover:underline">
                {ORG.email}
              </a>{" "}
              ou au {ORG.whatsappDisplay}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              2. Données collectées et finalités
            </h2>
            <ul className="mt-3 space-y-2 list-disc pl-5">
              <li>
                <strong>Demandes de contact et de devis ECO VEDES / L.I.C JEUX :</strong> nom, téléphone, quartier et détails de la demande afin de vous répondre sur WhatsApp ou par e-mail.
              </li>
              <li>
                <strong>Soutien &amp; dons Mobile Money :</strong> aucune donnée bancaire n'est stockée sur ce site ; les contributions passent directement par le Code Marchand officiel <strong>{ORG.merchantCode}</strong>.
              </li>
              <li>
                <strong>Préférences techniques locales :</strong> choix de langue (FR/EN) et consentement aux cookies.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              3. Sécurité &amp; Confidentialité
            </h2>
            <p className="mt-3">
              AC-VEDES applique des mesures techniques strictes pour protéger le site et les échanges : chiffrement HTTPS/TLS, en-têtes de sécurité HTTP (CSP, anti-clickjacking, protection MIME), cookies de session administrateur signés <code>HttpOnly</code> et protection anti-CSRF. Nous ne vendons ni ne louons jamais vos données à des tiers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              4. Conservation et vos droits
            </h2>
            <p className="mt-3">
              Vos informations de contact sont conservées uniquement le temps nécessaire au suivi de votre demande ou de votre abonnement de pré-collecte. Vous disposez à tout moment d'un droit d'accès, de rectification et de suppression de vos données en écrivant à{" "}
              <a href={`mailto:${ORG.email}`} className="text-[#0077CC] hover:underline">
                {ORG.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold">
            <Link href="/mentions-legales" className="text-[#0077CC] hover:underline">
              Mentions légales →
            </Link>
            <Link href="/cookies" className="text-[#0077CC] hover:underline">
              Politique cookies &amp; sécurité →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
