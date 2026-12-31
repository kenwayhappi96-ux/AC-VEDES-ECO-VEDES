"use client";

import { useEffect, useState } from "react";
import { UI_TEXT, useLang } from "@/lib/i18n";

export function BackToTopButton() {
  const { lang } = useLang();
  const t = UI_TEXT[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.backToTop}
      title={t.backToTop}
      className="fixed bottom-6 right-5 sm:right-7 z-40 w-12 h-12 rounded-full bg-[#072347] text-[#FACC15] border-2 border-[#FACC15]/75 shadow-[0_12px_28px_rgba(7,35,71,0.38)] hover:bg-[#FACC15] hover:text-[#072347] hover:-translate-y-1 transition-all flex items-center justify-center cursor-pointer"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
