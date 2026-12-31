"use client";

import { useState } from "react";
import { ECO_SERVICES, ORG, buildWhatsAppUrl } from "@/lib/data";

export function ContactFormClient({ defaultService }: { defaultService?: string }) {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [quartier, setQuartier] = useState("");
  const [objet, setObjet] = useState(defaultService || "pre-collecte");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const labelMap: Record<string, string> = {
      ...Object.fromEntries(ECO_SERVICES.map((s) => [s.id, `ECO VEDES — ${s.title}`])),
      lic: "L.I.C JEUX — Animation / Ludothèque",
      creche: "Crèche-Garderie Le Ciel Bleu",
      benevole: "Devenir bénévole / partenaire AC-VEDES",
      autre: "Autre demande",
    };
    const sujet = labelMap[objet] || objet;
    const text = [
      `Bonjour AC-VEDES / ECO VEDES,`,
      `Nom : ${nom}`,
      `Téléphone : ${telephone}`,
      quartier ? `Quartier (Douala) : ${quartier}` : "",
      `Objet : ${sujet}`,
      `Message : ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSent(true);
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#072347]">
          Envoyer une demande ou demander un devis
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Votre message est formaté proprement et envoyé directement à l'équipe sur WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#072347] mb-1.5">
            Nom complet *
          </label>
          <input
            type="text"
            required
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Ex. Jean-Paul Kamga"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#072347] mb-1.5">
            Téléphone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="Ex. 693 00 00 00"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#072347] mb-1.5">
            Quartier / Ville
          </label>
          <input
            type="text"
            value={quartier}
            onChange={(e) => setQuartier(e.target.value)}
            placeholder="Ex. Logbessou, Bonamoussadi, Akwa..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#072347] mb-1.5">
            Objet de la demande *
          </label>
          <select
            value={objet}
            onChange={(e) => setObjet(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#0077CC]"
          >
            {ECO_SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                ECO VEDES — {s.title}
              </option>
            ))}
            <option value="lic">L.I.C JEUX — Ludothèque Itinérante</option>
            <option value="creche">Crèche-Garderie Le Ciel Bleu</option>
            <option value="benevole">Devenir bénévole / partenaire</option>
            <option value="autre">Autre demande</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#072347] mb-1.5">
          Détails de votre besoin *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Précisez la date souhaitée, le type de lieu (maison, bureau, événement) ou votre question..."
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
        />
      </div>

      {sent && (
        <div className="rounded-xl bg-[#DCFCE7] border border-[#16A34A]/30 px-4 py-3 text-xs text-[#15803D] font-medium">
          Votre message a été préparé pour WhatsApp ({ORG.whatsappDisplay}). Si la fenêtre ne s'est pas ouverte, vérifiez votre bloqueur de pop-up.
        </div>
      )}

      <button
        type="submit"
        className="av-btn-primary w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer"
      >
        Envoyer via WhatsApp →
      </button>
    </form>
  );
}
