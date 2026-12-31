import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales officielles de l'association AC-VEDES (Douala, Cameroun).",
  alternates: { canonical: "/mentions-legales" },
};
import { ORG } from "@/lib/data";

export default function MentionsLegalesPage() {
  return (
    <div>
      <PageHero
        kicker="Informations réglementaires"
        title="Mentions légales."
        subtitle="Identification de l'association éditrice, direction de la publication, hébergement et propriété intellectuelle."
        breadcrumb="Mentions légales"
      />

      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-7 sm:p-11 shadow-xs space-y-8 text-sm sm:text-[15px] leading-relaxed text-slate-600">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              1. Éditeur du site
            </h2>
            <p className="mt-3">
              Le présent site est édité par <strong>{ORG.name}</strong> —{" "}
              <em>{ORG.fullName}</em>, association camerounaise de volontaires fondée en{" "}
              <strong>{ORG.foundedYear}</strong>.
            </p>
            <ul className="mt-3 space-y-1.5 list-disc pl-5">
              <li>
                <strong>Siège :</strong> {ORG.city}
              </li>
              <li>
                <strong>Directeur de la publication :</strong> {ORG.presidentName} ({ORG.presidentRole})
              </li>
              <li>
                <strong>Téléphone &amp; WhatsApp :</strong> {ORG.whatsappDisplay} / {ORG.phonePresident2}
              </li>
              <li>
                <strong>E-mail officiel :</strong>{" "}
                <a href={`mailto:${ORG.email}`} className="text-[#0077CC] hover:underline">
                  {ORG.email}
                </a>
              </li>
              <li>
                <strong>Code Marchand Mobile Money :</strong> {ORG.merchantCode} ({ORG.merchantName})
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              2. Hébergement
            </h2>
            <p className="mt-3">
              Le site web est hébergé sur l'infrastructure cloud sécurisée de{" "}
              <strong>Vercel Inc.</strong> (440 N Barranca Ave #4133, Covina, CA 91723, États-Unis) avec chiffrement HTTPS/TLS permanent.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              3. Propriété intellectuelle
            </h2>
            <p className="mt-3">
              L'ensemble des contenus présents sur ce site (textes, logos AC-VEDES, ECO VEDES, L.I.C JEUX, Crèche Le Ciel Bleu, Centre de Santé La Persévérance, photographies de terrain et affiches) est la propriété exclusive d'AC-VEDES ou de ses partenaires. Toute reproduction ou réutilisation non autorisée est interdite.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#072347]">
              4. Responsabilité &amp; Liens externes
            </h2>
            <p className="mt-3">
              AC-VEDES met tout en œuvre pour fournir des informations exactes et à jour sur ses 5 départements. Les liens externes (notamment vers WhatsApp) renvoient vers des services tiers soumis à leurs propres conditions d'utilisation.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold">
            <Link href="/confidentialite" className="text-[#0077CC] hover:underline">
              Politique de confidentialité →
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
