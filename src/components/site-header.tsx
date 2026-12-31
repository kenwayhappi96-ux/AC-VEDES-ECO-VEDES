"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ORG, buildWhatsAppUrl } from "@/lib/data";
import { UI_TEXT, useLang } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();
  const t = UI_TEXT[lang];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const NAV_ITEMS = [
    { href: "/", label: t.navHome },
    { href: "/a-propos", label: t.navAbout },
    { href: "/services", label: t.navServices },
    { href: "/creche", label: t.navCreche },
    { href: "/actualites", label: t.navNews },
    { href: "/soutenir", label: t.navSupport },
    { href: "/contact", label: t.navContact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waHref = buildWhatsAppUrl(
    "Bonjour AC-VEDES / ECO VEDES, je souhaite un renseignement ou un devis pour vos services."
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#072347]/98 border-[#FACC15]/25 shadow-[0_6px_28px_rgba(4,16,36,0.3)]"
          : "bg-[#072347]/92 border-white/10"
      } backdrop-blur-md`}
    >
      <div className="av-tri-bar h-[2.5px] w-full" aria-hidden="true" />
      <div className="max-w-[1360px] mx-auto px-3.5 sm:px-8 h-18 sm:h-20 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 justify-self-start group shrink-0"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo-acvedes.png"
            alt="Logo AC-VEDES"
            className="w-9 h-9 sm:w-11 sm:h-11 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base sm:text-xl font-bold tracking-tight text-white whitespace-nowrap">
              AC-<span className="text-[#FACC15]">VEDES</span>
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.14em] text-slate-300/80 whitespace-nowrap">
              {t.taglineHeader}
            </span>
          </div>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden lg:flex items-center gap-1 justify-self-center" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                  active
                    ? "text-[#FDE047] bg-[#FACC15]/12"
                    : "text-white/85 hover:text-[#FDE047] hover:bg-white/6"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#FACC15]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 justify-self-end shrink-0">
          {/* Sélecteur de langue FR / EN */}
          <div
            role="group"
            aria-label="Choix de la langue"
            className="inline-flex items-center rounded-full bg-white/8 border border-white/18 p-0.5 text-[10.5px] sm:text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === "fr"
                  ? "bg-[#FACC15] text-[#072347]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-[#FACC15] text-[#072347]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp AC-VEDES"
            title="WhatsApp AC-VEDES (+237 6 98 89 96 80)"
            className="av-btn-primary inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-[13.5px] font-semibold shrink-0"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
            <span className="hidden sm:inline whitespace-nowrap">{t.ctaRequest}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-white/15 bg-white/5 flex flex-col items-center justify-center gap-1.5 text-white shrink-0"
          >
            <span
              className={`block w-5 h-0.5 bg-white rounded-full transition-transform duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded-full transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded-full transition-transform duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 top-18 sm:top-20 z-40 bg-[#04142b]/70 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <nav
            className="ml-auto w-[300px] max-w-[86vw] h-[calc(100dvh-4.5rem)] sm:h-[calc(100dvh-5rem)] bg-[#072347] border-l border-[#FACC15]/20 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            aria-label="Navigation mobile"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3.5 rounded-xl text-[15px] font-medium border-b border-white/6 transition-colors ${
                      active ? "bg-[#FACC15]/15 text-[#FDE047]" : "text-white/90 hover:bg-white/6"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 text-xs text-slate-300">
                <p className="text-[#FDE047] font-semibold uppercase tracking-wider text-[10px]">
                  Soutien Mobile Money
                </p>
                <p className="mt-1 font-semibold text-white">
                  Code Marchand : {ORG.merchantCode}
                </p>
                <p className="text-slate-300">{ORG.whatsappDisplay} · {ORG.merchantName}</p>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold"
              >
                Contacter sur WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
