"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { UI_TEXT, useLang } from "@/lib/i18n";

const CONSENT_KEY = "acvedes_cookie_consent_v1";
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): string | null {
  if (typeof window === "undefined") return "pending";
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return "essential";
  }
}

function getServerSnapshot(): string | null {
  return "pending";
}

function saveConsent(choice: "all" | "essential") {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, choice);
  notify();
}

export function CookieBanner() {
  const { lang } = useLang();
  const t = UI_TEXT[lang];
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-label={t.cookieTitle}
      className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto rounded-2xl bg-[#072347]/97 text-white border border-[#FACC15]/35 p-5 shadow-[0_20px_50px_rgba(4,16,36,0.45)] backdrop-blur-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 text-xs sm:text-sm">
          <p className="font-display font-semibold text-[#FDE047] text-sm sm:text-base">
            {t.cookieTitle}
          </p>
          <p className="text-slate-200/90 leading-relaxed">
            {t.cookieBody}{" "}
            <Link href="/cookies" className="text-[#FDE047] underline hover:text-white">
              {t.cookieMore}
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
          <button
            type="button"
            onClick={() => saveConsent("all")}
            className="av-btn-primary px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            {t.cookieAccept}
          </button>
          <button
            type="button"
            onClick={() => saveConsent("essential")}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-white/10 border border-white/25 hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.cookieEssential}
          </button>
        </div>
      </div>
    </div>
  );
}
