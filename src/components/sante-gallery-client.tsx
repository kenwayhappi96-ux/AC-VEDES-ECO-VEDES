"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { CrechePhoto } from "@/lib/extras-types";

export function SanteGalleryClient({ photos }: { photos: CrechePhoto[] }) {
  const [selected, setSelected] = useState<CrechePhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  if (photos.length === 0) return null;

  const modalNode =
    selected && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
            className="fixed inset-0 z-[100] bg-[#04142b]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center gap-3.5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer l'aperçu"
                className="self-end inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#072347] hover:bg-[#FACC15] text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
                Fermer
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[76vh] max-w-full w-auto rounded-2xl shadow-2xl border border-white/20 object-contain bg-white"
              />
              {selected.caption && (
                <p className="px-4 py-2 rounded-full bg-[#072347]/90 border border-white/15 text-xs sm:text-sm text-white text-center max-w-2xl shadow-md">
                  {selected.caption}
                </p>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {photos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => setSelected(photo)}
            className="group relative rounded-3xl overflow-hidden border border-slate-200 bg-white p-2.5 shadow-md hover:shadow-xl transition-all text-left cursor-pointer"
            aria-label={`Agrandir : ${photo.caption}`}
          >
            <div className="relative rounded-2xl overflow-hidden bg-slate-50">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-72 object-cover object-top group-hover:scale-103 transition-transform duration-500"
              />
              <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-[#072347]/85 text-white text-[11px] font-semibold backdrop-blur-xs">
                Agrandir
              </span>
            </div>
            {photo.caption && (
              <p className="mt-2.5 px-1.5 pb-1 text-xs text-slate-600 line-clamp-2">
                {photo.caption}
              </p>
            )}
          </button>
        ))}
      </div>
      {modalNode}
    </>
  );
}
