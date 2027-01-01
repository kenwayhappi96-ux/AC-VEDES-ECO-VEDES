"use client";

import { useEffect, useState } from "react";
import type { GreetingConfig } from "@/lib/extras-types";
import { useLang } from "@/lib/i18n";

const DISMISSED_KEY = "acvedes_greeting_dismissed_2027";

const THEME_CLASSES: Record<string, string> = {
  navy: "from-[#072347] via-[#0B3569] to-[#0E4A7D]",
  sky: "from-[#0369A1] via-[#0077CC] to-[#0284C7]",
  green: "from-[#14532D] via-[#15803D] to-[#16A34A]",
};

const TITLE_SIZE_CLASSES: Record<string, string> = {
  md: "text-xl sm:text-2xl",
  lg: "text-2xl sm:text-3xl",
  xl: "text-3xl sm:text-4xl",
};

const TEXT_TONE_CLASSES: Record<string, string> = {
  dark: "text-slate-700",
  navy: "text-[#072347]",
  emerald: "text-[#14532D]",
};

/** Safe inline bold parser: renders **bold** segments without raw HTML injection. */
function renderFormattedText(text: string) {
  return text.split("\n").map((line, lineIdx) => (
    <p key={lineIdx} className={line.trim() === "" ? "h-2.5" : ""}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={idx} className="font-bold text-[#072347]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </p>
  ));
}

export function GreetingModal({ greeting }: { greeting: GreetingConfig }) {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [open, setOpen] = useState(false);

  const todayIso = new Date().toISOString().slice(0, 10);
  const inDateWindow =
    (!greeting.startDate || todayIso >= greeting.startDate) &&
    (!greeting.endDate || todayIso <= greeting.endDate);
  const isActive = greeting.enabled && inDateWindow;

  useEffect(() => {
    if (!isActive) return;
    try {
      if (window.sessionStorage.getItem(DISMISSED_KEY) === "1") return;
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setOpen(true), 650);
    return () => window.clearTimeout(timer);
  }, [isActive]);

  function handleClose() {
    setOpen(false);
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
  }

  if (!open || !isActive) return null;

  const badge = isEn ? greeting.badgeEn : greeting.badgeFr;
  const title = isEn ? greeting.titleEn : greeting.titleFr;
  const body = isEn ? greeting.bodyEn : greeting.bodyFr;
  const role = isEn ? greeting.signatureRoleEn : greeting.signatureRoleFr;
  const headerGradient = THEME_CLASSES[greeting.theme ?? "navy"] ?? THEME_CLASSES.navy;
  const titleSizeClass = TITLE_SIZE_CLASSES[greeting.titleSize ?? "lg"] ?? TITLE_SIZE_CLASSES.lg;
  const textToneClass = TEXT_TONE_CLASSES[greeting.textTone ?? "dark"] ?? TEXT_TONE_CLASSES.dark;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#04142b]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] rounded-3xl overflow-hidden bg-white shadow-[0_32px_80px_rgba(4,16,36,0.55)] border border-[#FACC15]/50 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bandeau festif habillé aux couleurs AC-VEDES */}
        <div className={`relative bg-gradient-to-br ${headerGradient} text-white px-6 sm:px-8 pt-6 pb-7 overflow-hidden shrink-0`}>
          <div className="av-tri-bar absolute top-0 left-0 right-0 h-1.5" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.3)_0%,transparent_70%)]"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label={isEn ? "Close" : "Fermer"}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/12 border border-white/20 text-white hover:bg-[#FACC15] hover:text-[#072347] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="flex items-center gap-3.5 pr-10">
            <img
              src="/images/logo-acvedes.png"
              alt="Logo AC-VEDES"
              className="w-13 h-13 object-contain shrink-0 drop-shadow-md"
            />
            <div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/45 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FDE047]">
                {badge}
              </span>
              <h2 className={`mt-1.5 font-display ${titleSizeClass} font-semibold text-white leading-tight`}>
                {title}
              </h2>
            </div>
          </div>
        </div>

        {/* Corps du message scrollable */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 bg-gradient-to-b from-[#FEFCE8]/45 via-white to-white">
          <div className={`text-sm sm:text-[15px] leading-relaxed ${textToneClass} space-y-1.5`}>
            {renderFormattedText(body)}
          </div>

          <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-[#072347] text-sm sm:text-base">
                {greeting.signatureName}
              </p>
              <p className="text-xs text-[#0077CC] font-medium">{role}</p>
            </div>
            <img
              src="/images/logo-ecovedes.png"
              alt="ECO VEDES"
              className="h-9 w-auto object-contain hidden sm:block"
            />
          </div>
        </div>

        {/* Pied de modale */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500">
            AC-VEDES • ECO VEDES • L.I.C • Crèche Le Ciel Bleu
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="av-btn-primary px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            {isEn ? "Continue to website →" : "Accéder au site →"}
          </button>
        </div>
      </div>
    </div>
  );
}
