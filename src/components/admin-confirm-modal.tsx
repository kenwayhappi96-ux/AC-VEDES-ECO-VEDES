"use client";

import { useState } from "react";

export interface AdminConfirmRequest {
  variant: "danger" | "confirm";
  title: string;
  description: string;
  details?: Array<{ label: string; value: string }>;
  confirmLabel: string;
  requirePassword?: boolean;
  passwordLabel?: string;
  onConfirm: (currentPassword?: string) => void | string | Promise<void | string>;
}

export function AdminConfirmModal({
  request,
  onClose,
}: {
  request: AdminConfirmRequest | null;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!request) return null;

  const isDanger = request.variant === "danger";

  function handleCancel() {
    if (busy) return;
    setPassword("");
    setShowPassword(false);
    setErrorMsg(null);
    onClose();
  }

  async function handleConfirm() {
    if (!request || busy) return;
    if (request.requirePassword && !password) {
      setErrorMsg("Veuillez saisir votre mot de passe actuel pour confirmer.");
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      const maybeError = await request.onConfirm(
        request.requirePassword ? password : undefined
      );
      if (typeof maybeError === "string" && maybeError) {
        setErrorMsg(maybeError);
        return;
      }
      setPassword("");
      setShowPassword(false);
      onClose();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={request.title}
      className="fixed inset-0 z-50 bg-[#04142b]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleCancel}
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
            ) : request.requirePassword ? (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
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
              {isDanger
                ? "Confirmation de suppression"
                : request.requirePassword
                ? "Vérification de sécurité requise"
                : "Vérification avant enregistrement"}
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

          {request.requirePassword && (
            <div className="rounded-2xl bg-[#FEFCE8] border border-[#EAB308]/40 p-4 space-y-2">
              <label className="block text-xs font-bold text-[#072347]">
                {request.passwordLabel ?? "Saisissez votre mot de passe actuel *"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      void handleConfirm();
                    }
                  }}
                  placeholder="Mot de passe actuel"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-16 text-sm focus:outline-none focus:border-[#0077CC]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#0077CC] cursor-pointer"
                >
                  {showPassword ? "Masquer" : "Voir"}
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Boutons d'action */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 shrink-0">
          <button
            type="button"
            disabled={busy}
            onClick={handleCancel}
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
            {busy ? "Vérification..." : request.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
