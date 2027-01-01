import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ORG, buildWhatsAppUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Centres de Santé La Persévérance — Olembé (Cité de la Guérison) & Ma'a Jérusalem | AC-VEDES",
  description:
    "Découvrez les Centres de Santé La Persévérance d'AC-VEDES : Olembé (Cité de la Guérison, Yaoundé — Tél : 677 57 44 71) et Ma'a Jérusalem (Mbam-et-Kim, 10 pièces construites à équiper).",
  alternates: { canonical: "/sante" },
};

const CARE_SERVICES = [
  {
    num: "01",
    title: "Consultations & Soins généraux",
    desc: "Accueil chaleureux, personnel qualifié et à l'écoute pour toute la famille : adultes, femmes enceintes et enfants.",
  },
  {
    num: "02",
    title: "Examens médicaux & Laboratoire",
    desc: "Analyses et examens médicaux fiables sur place pour un diagnostic rapide et une prise en charge adaptée.",
  },
  {
    num: "03",
    title: "Pharmacie & Médicaments essentiels",
    desc: "Délivrance de médicaments de qualité contrôlée et accompagnement thérapeutique attentif.",
  },
  {
    num: "04",
    title: "Santé communautaire & Prévention",
    desc: "Campagnes de sensibilisation, suivi des familles vulnérables et actions de proximité portées par AC-VEDES.",
  },
];

export default function SantePage() {
  const waSante = buildWhatsAppUrl(
    "Bonjour AC-VEDES, je souhaite un renseignement concernant le Centre de Santé La Persévérance (Olembé / Ma'a Jérusalem)."
  );

  return (
    <div>
      <PageHero
        kicker="Pôle Santé • CSP Cité de la Guérison"
        title="Centres de Santé La Persévérance."
        subtitle="Votre santé, notre priorité ! Des soins de qualité à Olembé (Yaoundé) et un nouveau centre de 10 pièces à équiper à Ma'a Jérusalem (Mbam-et-Kim)."
        breadcrumb="Santé La Persévérance"
      />

      {/* Présentation Olembé + Logo officiel CSP */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-sky">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <ScrollReveal>
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <img
                  src="/images/logo-csp-sante.png"
                  alt="Logo CSP Cité de la Guérison"
                  className="h-12 w-auto object-contain"
                />
                <div className="leading-tight">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                    Cité de la Guérison · Olembé
                  </p>
                  <p className="text-sm font-bold text-[#072347]">
                    Centre de Santé La Persévérance
                  </p>
                </div>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#072347] leading-tight">
                Des soins accessibles, humains et fiables pour toute la famille.
              </h2>

              <p className="text-slate-600 leading-relaxed">
                Porté par <strong>Mme Nicole Solange TAHANE</strong> (Promotrice) et toute son équipe médicale en partenariat avec <strong>AC-VEDES</strong>, le Centre de Santé La Persévérance d&apos;Olembé à Yaoundé offre au quotidien un accompagnement médical de proximité dans un cadre accueillant et rigoureux.
              </p>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2 text-sm text-slate-700 shadow-xs">
                <p>
                  <strong className="text-[#072347]">Adresse :</strong> Olembé, Cité de la Guérison — BP 25141 Messa, Yaoundé
                </p>
                <p>
                  <strong className="text-[#072347]">Téléphone direct CSP :</strong>{" "}
                  <a href="tel:+237677574471" className="text-[#0077CC] font-semibold hover:underline">
                    +237 6 77 57 44 71
                  </a>
                </p>
                <p>
                  <strong className="text-[#072347]">Coordination AC-VEDES :</strong>{" "}
                  {ORG.whatsappDisplay} / {ORG.phoneLic2}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="tel:+237677574471"
                  className="av-btn-primary px-6 py-3.5 rounded-full text-sm font-semibold"
                >
                  Appeler le Centre : 677 57 44 71
                </a>
                <a
                  href={waSante}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#072347] bg-white border border-slate-300 hover:border-[#0077CC] transition-colors"
                >
                  Écrire sur WhatsApp →
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white p-2.5 shadow-md">
                <img
                  src="/images/centre-sante-perseverance.jpeg"
                  alt="Centre de Santé La Persévérance d'Olembé — Cité de Guérison"
                  className="w-full h-72 object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white p-2.5 shadow-md">
                <img
                  src="/images/voeux-2027-sante-perseverance.jpeg"
                  alt="Mme Nicole Solange TAHANE et l'équipe du Centre de Santé La Persévérance"
                  className="w-full h-72 object-cover object-top rounded-2xl"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Nos 4 pôles de soins */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 av-section-eco border-t border-slate-200/70">
        <div className="max-w-[1200px] mx-auto">
          <header className="max-w-2xl mx-auto text-center mb-12">
            <span className="av-eyebrow text-[#16A34A]">Nos prestations médicales</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#072347]">
              Une prise en charge complète et bienveillante.
            </h2>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CARE_SERVICES.map((item, idx) => (
              <ScrollReveal key={item.num} delay={idx * 70}>
                <article className="h-full bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col">
                  <span className="av-outline-num text-3xl font-medium">{item.num}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#072347]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {item.desc}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projet Ma'a Jérusalem (Mbam-et-Kim) — Appel à équipement */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 bg-[#072347] text-white">
        <div className="max-w-[1100px] mx-auto rounded-3xl bg-white/[0.06] border border-white/15 p-7 sm:p-11 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
              Projet à financer · Mbam-et-Kim
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold leading-tight">
              Centre de Santé La Persévérance de Ma&apos;a Jérusalem : 10 pièces déjà construites !
            </h2>
            <p className="text-sm sm:text-base text-slate-200/85 leading-relaxed">
              Le bâtiment est debout. Nous recherchons des partenaires et bienfaiteurs pour équiper les salles de consultation, le laboratoire et la pharmacie afin de rapprocher les soins essentiels des populations rurales.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/projets"
              className="av-btn-primary px-7 py-3.5 rounded-full text-sm font-semibold"
            >
              Voir nos projets à financer →
            </Link>
            <Link
              href="/soutenir"
              className="px-6 py-3.5 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              Soutenir ({ORG.merchantCode})
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
