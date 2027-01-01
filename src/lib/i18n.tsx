"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type Lang = "fr" | "en";

const LANG_STORAGE_KEY = "acvedes_lang_v1";
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === LANG_STORAGE_KEY) cb();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): Lang {
  if (typeof window === "undefined") return "fr";
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    return v === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

function getServerSnapshot(): Lang {
  return "fr";
}

function saveLang(next: Lang) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LANG_STORAGE_KEY, next);
  document.documentElement.lang = next;
  notify();
}

interface LangContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: "fr",
  setLang: saveLang,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <LangContext.Provider value={{ lang, setLang: saveLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export const UI_TEXT = {
  fr: {
    navHome: "Accueil",
    navAbout: "L'Association",
    navPoles: "Services",
    navServices: "ECO VEDES",
    navCreche: "Crèche Le Ciel Bleu",
    navAllDepts: "Tous nos départements",
    navNews: "Actualités",
    navJobs: "Emplois",
    navSupport: "Soutenir",
    navContact: "Contact",
    ctaRequest: "Demander un service",
    taglineHeader: "Éducation • Hygiène • Solidarité",
    footerNav: "Navigation",
    footerDepts: "Nos 5 Départements",
    footerContact: "Contact & Soutien",
    footerLegal: "Mentions légales",
    footerPrivacy: "Confidentialité",
    footerCookies: "Cookies & Sécurité",
    footerAdmin: "Administration",
    footerRights: "Tous droits réservés.",
    writeWhatsapp: "Écrire sur WhatsApp →",
    backToTop: "Remonter en haut",
    cookieTitle: "Respect de votre vie privée & Cookies",
    cookieBody:
      "AC-VEDES utilise uniquement des cookies essentiels pour le bon fonctionnement du site (préférence de langue, sécurité de session) et mémoriser votre choix. Aucun cookie publicitaire n'est déposé sans votre accord.",
    cookieAccept: "Tout accepter",
    cookieEssential: "Essentiels uniquement",
    cookieMore: "Politique cookies",
  },
  en: {
    navHome: "Home",
    navAbout: "About Us",
    navPoles: "Services",
    navServices: "ECO VEDES",
    navCreche: "Le Ciel Bleu Nursery",
    navAllDepts: "All 5 Departments",
    navNews: "News",
    navJobs: "Careers",
    navSupport: "Support",
    navContact: "Contact",
    ctaRequest: "Request a service",
    taglineHeader: "Education • Hygiene • Solidarity",
    footerNav: "Navigation",
    footerDepts: "Our 5 Departments",
    footerContact: "Contact & Support",
    footerLegal: "Legal Notice",
    footerPrivacy: "Privacy Policy",
    footerCookies: "Cookies & Security",
    footerAdmin: "Admin",
    footerRights: "All rights reserved.",
    writeWhatsapp: "Message on WhatsApp →",
    backToTop: "Back to top",
    cookieTitle: "Privacy & Cookie Consent",
    cookieBody:
      "AC-VEDES uses essential cookies for site functionality (language preference, session security) and to remember your consent choice. No advertising cookies are set without your consent.",
    cookieAccept: "Accept all",
    cookieEssential: "Essential only",
    cookieMore: "Cookie Policy",
  },
} as const;
