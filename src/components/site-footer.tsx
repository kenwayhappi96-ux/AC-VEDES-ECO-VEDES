"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ORG, buildWhatsAppUrl } from "@/lib/data";
import { UI_TEXT, useLang } from "@/lib/i18n";

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 sm:border-0 pb-3 sm:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between sm:pointer-events-none text-left py-1 sm:py-0 sm:mb-5"
        aria-expanded={open}
      >
        <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FACC15]">
          {title}
        </h4>
        <svg
          viewBox="0 0 24 24"
          className={`w-4 h-4 text-[#FACC15] sm:hidden transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div className={`${open ? "block mt-3" : "hidden"} sm:block`}>{children}</div>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  const { lang } = useLang();
  const t = UI_TEXT[lang];
  const waHref = buildWhatsAppUrl("Bonjour AC-VEDES / ECO VEDES, je vous contacte depuis votre site web.");

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative bg-gradient-to-b from-[#072347] to-[#04142b] text-slate-300 pt-16 sm:pt-20 overflow-hidden">
      {/* Filet lumineux en haut (signature AuditFlow) */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/50 to-transparent"
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.25fr] gap-8 sm:gap-10 pb-14">
        {/* Colonne 1 : Identité */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-acvedes.png"
              alt="Logo AC-VEDES"
              className="w-12 h-12 object-contain drop-shadow-md"
            />
            <img
              src="/images/logo-ecovedes.png"
              alt="Logo ECO VEDES"
              className="h-12 w-auto rounded-xl object-contain bg-white/95 px-2.5 py-1 shadow-xs"
            />
          </div>
          <div className="font-display text-2xl font-bold text-white">
            AC-<span className="text-[#FACC15]">VEDES</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300/80">
            {ORG.fullName}. Basée à {ORG.city}.
          </p>
          <p className="font-display italic text-sm text-[#FDE047] pl-3 border-l-2 border-[#16A34A]">
            « {ORG.slogan} »
          </p>
        </div>

        {/* Colonne 2 : Navigation */}
        <FooterColumn title={t.footerNav}>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#FDE047] transition-colors">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/a-propos" className="hover:text-[#FDE047] transition-colors">
                L'Association AC-VEDES
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#FDE047] transition-colors">
                Services ECO VEDES
              </Link>
            </li>
            <li>
              <Link href="/projets" className="hover:text-[#FDE047] transition-colors">
                Projets &amp; Financement
              </Link>
            </li>
            <li>
              <Link href="/actualites" className="hover:text-[#FDE047] transition-colors">
                Actualités &amp; Publications
              </Link>
            </li>
            <li>
              <Link href="/rejoindre" className="hover:text-[#FDE047] transition-colors">
                Emplois, Formations &amp; Bénévolat
              </Link>
            </li>
            <li>
              <Link href="/soutenir" className="hover:text-[#FDE047] transition-colors">
                Soutenir l'association
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FDE047] transition-colors">
                Nous contacter
              </Link>
            </li>
          </ul>
        </FooterColumn>

        {/* Colonne 3 : Nos 5 départements */}
        <FooterColumn title={t.footerDepts}>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/services" className="hover:text-[#FDE047] transition-colors">
                ECO VEDES — Assainissement
              </Link>
            </li>
            <li>
              <Link href="/a-propos#pole-lic" className="hover:text-[#FDE047] transition-colors">
                L.I.C — Ludothèque Itinérante
              </Link>
            </li>
            <li>
              <Link href="/creche" className="hover:text-[#FDE047] transition-colors">
                Crèche-Garderie Le Ciel Bleu
              </Link>
            </li>
            <li>
              <Link href="/a-propos#pole-sante" className="hover:text-[#FDE047] transition-colors">
                Santé — Centres La Persévérance
              </Link>
            </li>
            <li>
              <Link href="/a-propos#pole-sport" className="hover:text-[#FDE047] transition-colors">
                Centre sportif &amp; loisirs (Douala 5e)
              </Link>
            </li>
          </ul>
        </FooterColumn>

        {/* Colonne 4 : Contact */}
        <FooterColumn title={t.footerContact}>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FACC15] mt-1 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{ORG.city}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FACC15] mt-1 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <div>
                <a href={`tel:+${ORG.whatsappRaw}`} className="hover:text-[#FDE047] block">
                  WhatsApp : {ORG.whatsappDisplay}
                </a>
                <span className="text-xs text-slate-400 block">
                  Tél : {ORG.phoneLic2} · ECO VEDES : {ORG.phoneEcoDisplay}
                </span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FACC15] mt-1 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <a href={`mailto:${ORG.email}`} className="hover:text-[#FDE047]">
                {ORG.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#16A34A] mt-1 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
              <span>
                Code Marchand : <strong className="text-[#FDE047]">{ORG.merchantCode}</strong> ({ORG.merchantName})
              </span>
            </li>
            <li className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE047] hover:underline"
              >
                {t.writeWhatsapp}
              </a>
              <a
                href={ORG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-[#FDE047] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                Facebook AC-VEDES
              </a>
            </li>
          </ul>
        </FooterColumn>
      </div>

      {/* Bas du footer */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-[#FDE047]">AC-VEDES &amp; ECO VEDES</strong> — Douala, Cameroun. {t.footerRights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-[#FDE047]">
              {t.footerLegal}
            </Link>
            <Link href="/confidentialite" className="hover:text-[#FDE047]">
              {t.footerPrivacy}
            </Link>
            <Link href="/cookies" className="hover:text-[#FDE047]">
              {t.footerCookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
