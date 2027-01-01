"use client";

import { useState } from "react";

export interface AdminConfirmRequest {
  variant: "danger" | "confirm";
  title: string;
  description: string;
  details?: Array<{ label: string; value: string }>;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
}

export function AdminConfirmModal({
  request,
  onClose,
}: {
  request: AdminConfirmRequest | null;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);

  if (!request) return null;

  const isDanger = request.variant === "danger";

  async function handleConfirm() {
    if (!request || busy) return;
    setBusy(true);
    try {
      await request.onConfirm();
    } finally {
      setBusy(false);
      onClose();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={request.title}
      className="fixed inset-0 z-50 bg-[#04142b]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => {
        if (!busy) onClose();
      }}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête */}
        <div
          className={`px-6 py-5 text-white flex items-start gap-3.5 shrink-0 ${
            isDanger
              ? "bg-gradient-to-r from-red-700 to-red-600"
              : "bg-gradient-to-r from-[#072347] to-[#0B3569]"
          }`}
        >
          <span
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
              isDanger ? "bg-white/15 text-white" : "bg-[#FACC15]/20 text-[#FDE047]"
            }`}
          >
            {isDanger ? (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            )}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
              {isDanger ? "Confirmation de suppression" : "Vérification avant enregistrement"}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug mt-0.5">
              {request.title}
            </h3>
          </div>
        </div>

        {/* Corps récapitulatif */}
        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">{request.description}</p>

          {request.details && request.details.length > 0 && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 divide-y divide-slate-200/80">
              {request.details.map((item, idx) => (
                <div key={idx} className="px-4 py-2.5 text-xs sm:text-sm">
                  <span className="font-semibold text-[#072347]">{item.label} : </span>
                  <span className="text-slate-700 break-words">{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Boutons d'action */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 shrink-0">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleConfirm()}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 ${
              isDanger
                ? "bg-red-600 text-white hover:bg-red-700"
                : "av-btn-primary"
            }`}
          >
            {busy ? "Traitement..." : request.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
