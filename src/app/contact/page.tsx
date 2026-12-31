import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact & Devis — AC-VEDES & ECO VEDES Douala",
  description:
    "Contactez AC-VEDES (Mr NGASSAM TEGNA Ludovic Raymond) et ECO VEDES à Douala par WhatsApp (+237 6 98 89 96 80) ou par e-mail (acvedes@gmail.com).",
  alternates: { canonical: "/contact" },
};
import { ContactFormClient } from "@/components/contact-form-client";
import { ORG } from "@/lib/data";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>
      <PageHero
        kicker="Nous contacter"
        title="Parlons de votre besoin à Douala."
        subtitle="Devis nettoyage, abonnement pré-collecte ECO VEDES, animation L.I.C JEUX ou inscription à la Crèche Le Ciel Bleu."
        breadcrumb="Contact"
      />

      <section className="py-20 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1150px] mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-8 items-start">
          <ContactFormClient defaultService={params.service} />

          <div className="space-y-5">
            <div className="rounded-3xl bg-[#072347] text-white p-7 sm:p-8 space-y-5">
              <h3 className="font-display text-xl font-semibold text-[#FDE047]">
                Coordonnées directes
              </h3>
              <div className="space-y-4 text-sm text-slate-200">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Président exécutif &amp; chef des projets
                  </p>
                  <p className="font-semibold text-white mt-0.5">{ORG.presidentName}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Siège</p>
                  <p className="font-medium text-white mt-0.5">{ORG.city}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    AC-VEDES / L.I.C / Santé / Projets
                  </p>
                  <p className="font-medium text-white mt-0.5">
                    {ORG.phonePresident1} / {ORG.phonePresident2}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    ECO VEDES (Nettoyage &amp; Pré-collecte)
                  </p>
                  <p className="font-medium text-white mt-0.5">{ORG.phoneEco}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">E-mail</p>
                  <a href={`mailto:${ORG.email}`} className="font-medium text-[#FDE047] hover:underline mt-0.5 block">
                    {ORG.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Page Facebook officielle</p>
                  <a
                    href={ORG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#FDE047] hover:underline mt-0.5 inline-flex items-center gap-1.5"
                  >
                    facebook.com/ACVEDES →
                  </a>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Code Marchand Mobile Money
                  </p>
                  <p className="font-display text-2xl font-bold text-[#FACC15] mt-0.5">
                    {ORG.merchantCode} <span className="text-xs font-sans font-normal text-slate-300">({ORG.merchantName})</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
