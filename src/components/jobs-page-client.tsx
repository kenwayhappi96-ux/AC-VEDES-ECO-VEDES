"use client";

import { useState } from "react";
import type { JobOffer } from "@/lib/extras-types";
import { ORG, buildWhatsAppUrl } from "@/lib/data";

const TYPE_STYLES: Record<string, string> = {
  Formation: "bg-[#FEF9C3] text-[#854D0E] border-[#EAB308]/40",
  Emploi: "bg-[#DBEAFE] text-[#1E40AF] border-[#3B82F6]/30",
  Stage: "bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30",
  Bénévolat: "bg-[#F3E8FF] text-[#6B21A8] border-[#A855F7]/30",
};

export function JobsPageClient({ jobs }: { jobs: JobOffer[] }) {
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [experience, setExperience] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  function openApplyModal(job: JobOffer | null) {
    setSelectedJob(job);
    setFeedback(null);
  }

  function buildApplicationText() {
    const targetTitle = selectedJob
      ? `${selectedJob.type} : ${selectedJob.title}`
      : "Candidature spontanée (Emploi / Formation / Bénévolat)";
    return [
      `Bonjour AC-VEDES,`,
      `Je souhaite postuler pour : ${targetTitle}`,
      `Nom complet : ${fullName}`,
      `Téléphone / WhatsApp : ${phone}`,
      district ? `Quartier (Douala) : ${district}` : "",
      `Présentation / Motivation : ${experience}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleApplyWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text = buildApplicationText();
    setFeedback(
      `Votre candidature est prête sur WhatsApp (${ORG.whatsappDisplay}). Si la fenêtre ne s'est pas ouverte, autorisez les pop-ups.`
    );
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  function handleApplyEmail() {
    if (!fullName.trim() || !phone.trim()) {
      setFeedback("Veuillez renseigner au moins votre nom et votre téléphone avant d'envoyer par e-mail.");
      return;
    }
    const emailTo = selectedJob?.contactEmail?.trim() || ORG.email;
    const subject = selectedJob
      ? `Candidature — ${selectedJob.title}`
      : "Candidature spontanée — AC-VEDES";
    const body = `${buildApplicationText()}\n\n(Vous pouvez joindre votre CV PDF à cet e-mail avant l'envoi.)`;
    setFeedback(
      `Votre application mail s'ouvre vers ${emailTo}. N'oubliez pas de joindre votre CV si vous en avez un !`
    );
    window.location.href = `mailto:${encodeURIComponent(emailTo)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="space-y-12">
      {/* Liste des offres & formations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {jobs.map((job) => (
          <article
            key={job.id}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
          >
            {/* Affiche cliquable (zoom complet) */}
            <button
              type="button"
              onClick={() => setZoomImage({ src: job.image, title: job.title })}
              className="relative group w-full aspect-[16/10] bg-slate-100 overflow-hidden text-left cursor-pointer"
              aria-label={`Voir l'affiche complète : ${job.title}`}
            >
              <img
                src={job.image}
                alt={job.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
              />
              <span className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border shadow-xs ${
                    TYPE_STYLES[job.type] ?? "bg-white text-[#072347] border-slate-200"
                  }`}
                >
                  {job.type}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-xs ${
                    job.open
                      ? "bg-[#16A34A] text-white"
                      : "bg-slate-700 text-white"
                  }`}
                >
                  {job.open ? "Ouvert" : "Clôturé"}
                </span>
              </span>
              <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#072347]/85 text-white text-[11px] font-semibold backdrop-blur-xs">
                Cliquer pour agrandir l&apos;affiche
              </span>
            </button>

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                <span>{job.durationOrContract}</span>
                <span>•</span>
                <span className="text-[#0077CC] font-semibold">{job.deadline}</span>
              </div>

              <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold text-[#072347] leading-snug">
                {job.title}
              </h2>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{job.summary}</p>

              {job.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                  {job.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <p>
                  <strong className="text-[#072347]">Lieu :</strong> {job.location}
                </p>
                <p>
                  <strong className="text-[#072347]">Contact :</strong> {job.contactPhone} · {job.contactEmail}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={!job.open}
                  onClick={() => openApplyModal(job)}
                  className="av-btn-primary px-6 py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {job.open ? "Postuler / S'inscrire →" : "Offre clôturée"}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomImage({ src: job.image, title: job.title })}
                  className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#072347] border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Voir l&apos;affiche
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bandeau Candidature Spontanée / Bénévolat */}
      <div className="rounded-3xl bg-gradient-to-br from-[#072347] via-[#0B3569] to-[#0E4A7D] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
            Candidature spontanée &amp; Bénévolat
          </span>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold">
            Vous voulez rejoindre l&apos;équipe AC-VEDES, ECO VEDES ou L.I.C ?
          </h3>
          <p className="mt-2 text-sm text-slate-200/85 leading-relaxed">
            Animateurs jeunesse, agents volontaires ECO VEDES, éducatrices petite enfance ou bénévoles : envoyez-nous votre profil directement par WhatsApp ou par e-mail avec votre CV.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openApplyModal(null)}
          className="av-btn-primary px-7 py-3.5 rounded-full text-sm font-semibold shrink-0 cursor-pointer"
        >
          Candidature spontanée →
        </button>
      </div>

      {/* Modale de candidature (WhatsApp + E-mail CV) */}
      {(selectedJob !== null || feedback !== null) && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#04142b]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setSelectedJob(null);
            setFeedback(null);
          }}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#FACC15]/40 p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077CC]">
                  {selectedJob ? `${selectedJob.type} · AC-VEDES` : "Candidature spontanée"}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#072347] mt-0.5">
                  {selectedJob ? selectedJob.title : "Rejoindre l'équipe AC-VEDES"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedJob(null);
                  setFeedback(null);
                }}
                aria-label="Fermer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleApplyWhatsApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. Marie-Claire Ndjock"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex. 698 00 00 00"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1">
                  Quartier / Ville
                </label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Ex. Logbessou, Sodikombo, PK13..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1">
                  Votre motivation / expérience *
                </label>
                <textarea
                  rows={4}
                  required
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="Présentez-vous en quelques lignes (disponibilité, parcours, motivation)..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              {feedback && (
                <div className="rounded-xl bg-[#DCFCE7] border border-[#16A34A]/30 px-4 py-3 text-xs text-[#15803D] font-medium">
                  {feedback}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="av-btn-primary flex-1 px-5 py-3 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Postuler via WhatsApp →
                </button>
                <button
                  type="button"
                  onClick={handleApplyEmail}
                  className="flex-1 px-5 py-3 rounded-full text-sm font-semibold text-[#072347] border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Envoyer par E-mail (avec CV)
                </button>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                Astuce : utilisez WhatsApp pour une réponse rapide, ou E-mail pour joindre un CV PDF.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox zoom affiche complète */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#04142b]/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomImage(null)}
              aria-label="Fermer l'aperçu"
              className="self-end w-10 h-10 rounded-full bg-white/15 border border-white/25 text-white hover:bg-[#FACC15] hover:text-[#072347] flex items-center justify-center cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            <img
              src={zoomImage.src}
              alt={zoomImage.title}
              className="max-h-[80vh] w-auto rounded-2xl shadow-2xl border border-white/15 object-contain bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
