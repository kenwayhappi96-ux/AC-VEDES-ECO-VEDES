"use client";

import { useState } from "react";
import type {
  CrecheConfig,
  CrecheFormula,
  GreetingConfig,
} from "@/lib/extras-types";

interface AdminExtrasTabProps {
  initialGreeting: GreetingConfig;
  initialCreche: CrecheConfig;
  adminFetch: (url: string, init: RequestInit) => Promise<Response>;
  onUploadImage: (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void,
    onError: (msg: string) => void
  ) => Promise<void>;
  uploadingImg: boolean;
}

export function AdminExtrasTab({
  initialGreeting,
  initialCreche,
  adminFetch,
  onUploadImage,
  uploadingImg,
}: AdminExtrasTabProps) {
  const [greeting, setGreeting] = useState<GreetingConfig>(initialGreeting);
  const [creche, setCreche] = useState<CrecheConfig>(initialCreche);
  const [savingGreeting, setSavingGreeting] = useState(false);
  const [savingCreche, setSavingCreche] = useState(false);
  const [greetingMsg, setGreetingMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [crecheMsg, setCrecheMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [newPhotoCaption, setNewPhotoCaption] = useState("");

  async function saveGreeting(e: React.FormEvent) {
    e.preventDefault();
    setSavingGreeting(true);
    setGreetingMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ greeting }),
      });
      const data = (await res.json()) as { greeting?: GreetingConfig; error?: string };
      if (!res.ok || !data.greeting) {
        setGreetingMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setGreeting(data.greeting);
      setGreetingMsg({
        type: "ok",
        text: greeting.enabled
          ? "Popup de vœux activée et enregistrée dans Supabase !"
          : "Popup de vœux désactivée et enregistrée dans Supabase.",
      });
    } catch {
      setGreetingMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingGreeting(false);
    }
  }

  async function saveCreche(e: React.FormEvent) {
    e.preventDefault();
    setSavingCreche(true);
    setCrecheMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ creche }),
      });
      const data = (await res.json()) as { creche?: CrecheConfig; error?: string };
      if (!res.ok || !data.creche) {
        setCrecheMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setCreche(data.creche);
      setCrecheMsg({
        type: "ok",
        text: "Page Crèche (tarifs, formules & galerie) mise à jour en direct dans Supabase !",
      });
    } catch {
      setCrecheMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingCreche(false);
    }
  }

  function updateFormula(index: number, patch: Partial<CrecheFormula>) {
    setCreche((prev) => ({
      ...prev,
      formulas: prev.formulas.map((f, i) => (i === index ? { ...f, ...patch } : f)),
    }));
  }

  function addFormula() {
    setCreche((prev) => ({
      ...prev,
      formulas: [
        ...prev.formulas,
        {
          id: `formule-${Date.now()}`,
          badge: "Nouvelle formule",
          title: "Titre de la formule",
          points: ["Point clé 1", "Point clé 2"],
        },
      ],
    }));
  }

  function removeFormula(index: number) {
    setCreche((prev) => ({
      ...prev,
      formulas: prev.formulas.filter((_, i) => i !== index),
    }));
  }

  function removeGalleryPhoto(index: number) {
    setCreche((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  }

  return (
    <div className="space-y-8">
      {/* 1. GESTION DU MESSAGE DE VŒUX / POPUP D'ACCUEIL */}
      <form
        onSubmit={saveGreeting}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077CC]">
              Popup d&apos;accueil (apparaît 1 fois à l&apos;arrivée)
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
              Message de vœux 2027 / Annonce officielle
            </h2>
          </div>

          <label className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FEFCE8] border border-[#EAB308]/40 text-xs font-bold text-[#072347] cursor-pointer">
            <input
              type="checkbox"
              checked={greeting.enabled}
              onChange={(e) => setGreeting({ ...greeting, enabled: e.target.checked })}
              className="w-4 h-4 accent-[#072347]"
            />
            {greeting.enabled ? "Popup ACTIVÉE sur l'accueil" : "Popup DÉSACTIVÉE"}
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#072347]">
              Version Française (FR)
            </p>
            <input
              type="text"
              value={greeting.titleFr}
              onChange={(e) => setGreeting({ ...greeting, titleFr: e.target.value })}
              placeholder="Titre FR"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
            <textarea
              rows={6}
              value={greeting.bodyFr}
              onChange={(e) => setGreeting({ ...greeting, bodyFr: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0077CC]">
              English Version (EN)
            </p>
            <input
              type="text"
              value={greeting.titleEn}
              onChange={(e) => setGreeting({ ...greeting, titleEn: e.target.value })}
              placeholder="Title EN"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
            />
            <textarea
              rows={6}
              value={greeting.bodyEn}
              onChange={(e) => setGreeting({ ...greeting, bodyEn: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-xs sm:text-sm"
            />
          </div>
        </div>

        {greetingMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              greetingMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {greetingMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingGreeting}
          className="av-btn-primary px-7 py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingGreeting ? "Enregistrement..." : "Enregistrer le message d'accueil"}
        </button>
      </form>

      {/* 2. GESTION COMPLÈTE DE LA CRÈCHE LE CIEL BLEU */}
      <form
        onSubmit={saveCreche}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
            Page /creche en direct
          </span>
          <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
            Crèche-Garderie Le Ciel Bleu : tarifs, formules &amp; galerie
          </h2>
        </div>

        {/* Tarifs, horaires & infos clés */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Statut / Bandeau</label>
            <input
              type="text"
              value={creche.statusBadge}
              onChange={(e) => setCreche({ ...creche, statusBadge: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Horaires</label>
            <input
              type="text"
              value={creche.hours}
              onChange={(e) => setCreche({ ...creche, hours: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Capacité</label>
            <input
              type="text"
              value={creche.capacity}
              onChange={(e) => setCreche({ ...creche, capacity: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Frais d&apos;inscription</label>
            <input
              type="text"
              value={creche.registrationFee}
              onChange={(e) => setCreche({ ...creche, registrationFee: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Pension mensuelle</label>
            <input
              type="text"
              value={creche.monthlyFee}
              onChange={(e) => setCreche({ ...creche, monthlyFee: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Pension annuelle / tranches</label>
            <input
              type="text"
              value={creche.annualFee}
              onChange={(e) => setCreche({ ...creche, annualFee: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#072347] mb-1">Localisation</label>
            <input
              type="text"
              value={creche.location}
              onChange={(e) => setCreche({ ...creche, location: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">Téléphones Crèche</label>
            <input
              type="text"
              value={creche.phones}
              onChange={(e) => setCreche({ ...creche, phones: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        {/* Formules (ajouter / modifier / supprimer) */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-[#072347]">
              Formules d&apos;accueil ({creche.formulas.length})
            </h3>
            <button
              type="button"
              onClick={addFormula}
              className="px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#0077CC]/30 text-[#0077CC] text-xs font-bold hover:bg-[#0077CC] hover:text-white transition-colors cursor-pointer"
            >
              + Ajouter une formule
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {creche.formulas.map((f, idx) => (
              <div
                key={f.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-500">Formule #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeFormula(idx)}
                    className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Supprimer
                  </button>
                </div>
                <input
                  type="text"
                  value={f.badge}
                  onChange={(e) => updateFormula(idx, { badge: e.target.value })}
                  placeholder="Âge / Badge"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={f.title}
                  onChange={(e) => updateFormula(idx, { title: e.target.value })}
                  placeholder="Titre de la formule"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                />
                <textarea
                  rows={4}
                  value={f.points.join("\n")}
                  onChange={(e) =>
                    updateFormula(idx, {
                      points: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="1 avantage par ligne..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Galerie photos Crèche */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#072347]">
            Galerie photos Crèche ({creche.gallery.length})
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EFF6FF]/60 border border-[#0077CC]/20 rounded-2xl p-4">
            <input
              type="text"
              value={newPhotoCaption}
              onChange={(e) => setNewPhotoCaption(e.target.value)}
              placeholder="Légende de la nouvelle photo..."
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
            />
            <input
              type="file"
              disabled={uploadingImg}
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) =>
                void onUploadImage(
                  e,
                  (url) => {
                    setCreche((prev) => ({
                      ...prev,
                      gallery: [
                        ...prev.gallery,
                        {
                          src: url,
                          caption:
                            newPhotoCaption.trim() || "Crèche-Garderie Le Ciel Bleu — AC-VEDES",
                        },
                      ],
                    }));
                    setNewPhotoCaption("");
                    setCrecheMsg({
                      type: "ok",
                      text: "Photo ajoutée ! Cliquez sur Enregistrer la Crèche pour publier.",
                    });
                  },
                  (msg) => setCrecheMsg({ type: "err", text: msg })
                )
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {creche.gallery.map((g, idx) => (
              <div
                key={`${g.src}-${idx}`}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
              >
                <img src={g.src} alt={g.caption} className="w-full h-28 object-cover" />
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                  <p className="text-[11px] text-slate-600 line-clamp-2">{g.caption}</p>
                  <button
                    type="button"
                    onClick={() => removeGalleryPhoto(idx)}
                    className="self-start text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Supprimer photo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {crecheMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              crecheMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {crecheMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingCreche || uploadingImg}
          className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingCreche ? "Enregistrement..." : "Enregistrer la page Crèche"}
        </button>
      </form>
    </div>
  );
}
