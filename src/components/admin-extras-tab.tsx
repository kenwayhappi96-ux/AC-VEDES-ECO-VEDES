"use client";

import { useState } from "react";
import type {
  CrecheConfig,
  CrecheFormula,
  GreetingConfig,
  GreetingTextTone,
  GreetingTheme,
  GreetingTitleSize,
  JobOffer,
  JobType,
  PartnerItem,
  ProjectItem,
  ProjectStatus,
  SanteConfig,
} from "@/lib/extras-types";
import type { AdminConfirmRequest } from "./admin-confirm-modal";

interface AdminExtrasTabProps {
  initialGreeting: GreetingConfig;
  initialCreche: CrecheConfig;
  initialJobs: JobOffer[];
  initialPartners: PartnerItem[];
  initialProjects: ProjectItem[];
  initialSante: SanteConfig;
  adminFetch: (url: string, init: RequestInit) => Promise<Response>;
  onUploadImage: (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void,
    onError: (msg: string) => void
  ) => Promise<void>;
  uploadingImg: boolean;
  requestConfirm: (req: AdminConfirmRequest) => void;
}

const JOB_TYPES: JobType[] = ["Formation", "Emploi", "Stage", "Bénévolat"];

export function AdminExtrasTab({
  initialGreeting,
  initialCreche,
  initialJobs,
  initialPartners,
  initialProjects,
  initialSante,
  adminFetch,
  onUploadImage,
  uploadingImg,
  requestConfirm,
}: AdminExtrasTabProps) {
  const [greeting, setGreeting] = useState<GreetingConfig>(initialGreeting);
  const [creche, setCreche] = useState<CrecheConfig>(initialCreche);
  const [jobs, setJobs] = useState<JobOffer[]>(initialJobs);
  const [partners, setPartners] = useState<PartnerItem[]>(initialPartners);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [sante, setSante] = useState<SanteConfig>(initialSante);

  const [savingGreeting, setSavingGreeting] = useState(false);
  const [savingCreche, setSavingCreche] = useState(false);
  const [savingJobs, setSavingJobs] = useState(false);
  const [savingPartners, setSavingPartners] = useState(false);
  const [savingProjects, setSavingProjects] = useState(false);
  const [savingSante, setSavingSante] = useState(false);

  const [greetingMsg, setGreetingMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [crecheMsg, setCrecheMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [jobsMsg, setJobsMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [partnersMsg, setPartnersMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [projectsMsg, setProjectsMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [santeMsg, setSanteMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [newPhotoCaption, setNewPhotoCaption] = useState("");
  const [newSanteCaption, setNewSanteCaption] = useState("");

  async function executeSaveGreeting() {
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

  function saveGreeting(e: React.FormEvent) {
    e.preventDefault();
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour du message d'accueil ?",
      description:
        "Vérifiez le récapitulatif ci-dessous avant d'appliquer les modifications sur la page d'accueil :",
      details: [
        { label: "Affichage", value: greeting.enabled ? "Popup ACTIVÉE" : "Popup DÉSACTIVÉE" },
        {
          label: "Période automatique",
          value:
            greeting.startDate || greeting.endDate
              ? `Du ${greeting.startDate || "..."} au ${greeting.endDate || "..."}`
              : "Toute l'année (sans limite)",
        },
        { label: "Titre FR", value: greeting.titleFr },
        { label: "Titre EN", value: greeting.titleEn },
        {
          label: "Style",
          value: `Bandeau ${greeting.theme ?? "navy"} · Titre ${greeting.titleSize ?? "lg"} · Texte ${greeting.textTone ?? "dark"}`,
        },
      ],
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveGreeting,
    });
  }

  async function executeSaveCreche() {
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

  function saveCreche(e: React.FormEvent) {
    e.preventDefault();
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour de la page Crèche ?",
      description:
        "Les informations ci-dessous seront immédiatement publiées sur /creche :",
      details: [
        { label: "Bandeau", value: creche.statusBadge },
        { label: "Horaires", value: creche.hours },
        { label: "Inscription", value: creche.registrationFee },
        { label: "Mensualité", value: creche.monthlyFee },
        { label: "Formules actives", value: `${creche.formulas.length} formule(s)` },
        { label: "Photos galerie", value: `${creche.gallery.length} photo(s)` },
      ],
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveCreche,
    });
  }

  async function executeSaveJobs() {
    setSavingJobs(true);
    setJobsMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobs }),
      });
      const data = (await res.json()) as { jobs?: JobOffer[]; error?: string };
      if (!res.ok || !data.jobs) {
        setJobsMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setJobs(data.jobs);
      setJobsMsg({
        type: "ok",
        text: "Offres d'emploi & formations enregistrées en direct dans Supabase (/rejoindre) !",
      });
    } catch {
      setJobsMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingJobs(false);
    }
  }

  function saveJobs(e: React.FormEvent) {
    e.preventDefault();
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour des offres & formations ?",
      description:
        "Les offres suivantes seront publiées immédiatement sur la page /rejoindre :",
      details: jobs.map((j, idx) => ({
        label: `Offre #${idx + 1} (${j.type})`,
        value: `${j.title} — ${j.open ? "Ouverte" : "Clôturée"}`,
      })),
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveJobs,
    });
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
    const target = creche.formulas[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer cette formule de la Crèche ?",
      description:
        "Cette formule sera retirée de la liste (pensez ensuite à cliquer sur Enregistrer la page Crèche pour valider sur le site).",
      details: [
        { label: "Formule", value: target.title },
        { label: "Badge", value: target.badge },
      ],
      confirmLabel: "Oui, supprimer la formule",
      onConfirm: () => {
        setCreche((prev) => ({
          ...prev,
          formulas: prev.formulas.filter((_, i) => i !== index),
        }));
      },
    });
  }

  function removeGalleryPhoto(index: number) {
    const target = creche.gallery[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer cette photo de la galerie Crèche ?",
      description:
        "La photo sera retirée de la galerie et effacée de Supabase Storage lors de l'enregistrement.",
      details: [{ label: "Légende", value: target.caption }],
      confirmLabel: "Oui, supprimer la photo",
      onConfirm: () => {
        setCreche((prev) => ({
          ...prev,
          gallery: prev.gallery.filter((_, i) => i !== index),
        }));
      },
    });
  }

  function updateJob(index: number, patch: Partial<JobOffer>) {
    setJobs((prev) => prev.map((j, i) => (i === index ? { ...j, ...patch } : j)));
  }

  function addJob() {
    setJobs((prev) => [
      {
        id: `offre-${Date.now()}`,
        title: "Nouvelle offre d'emploi ou formation AC-VEDES",
        type: "Formation",
        location: "Centre AC-VEDES — Logbessou Sodikombo, Douala 5e",
        durationOrContract: "3 mois · Pratique",
        deadline: "Inscriptions ouvertes",
        open: true,
        summary: "Décrivez ici l'opportunité, le public visé et les objectifs...",
        highlights: ["Point fort 1", "Point fort 2"],
        image: "/images/emploi-formation-beignets.jpeg",
        contactPhone: "+237 6 98 89 96 80",
        contactEmail: "contact@acvedes.org",
      },
      ...prev,
    ]);
  }

  function removeJob(index: number) {
    const target = jobs[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer cette offre d'emploi / formation ?",
      description:
        "Cette offre sera retirée de la liste (cliquez ensuite sur Enregistrer les offres pour confirmer la suppression en ligne).",
      details: [
        { label: "Titre", value: target.title },
        { label: "Type", value: target.type },
      ],
      confirmLabel: "Oui, supprimer cette offre",
      onConfirm: () => {
        setJobs((prev) => prev.filter((_, i) => i !== index));
      },
    });
  }

  async function executeSavePartners() {
    setSavingPartners(true);
    setPartnersMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partners }),
      });
      const data = (await res.json()) as { partners?: PartnerItem[]; error?: string };
      if (!res.ok || !data.partners) {
        setPartnersMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setPartners(data.partners);
      setPartnersMsg({
        type: "ok",
        text: "Partenaires & logos enregistrés en direct dans Supabase (Accueil & À propos) !",
      });
    } catch {
      setPartnersMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingPartners(false);
    }
  }

  function savePartners(e: React.FormEvent) {
    e.preventDefault();
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour des partenaires ?",
      description:
        "Les partenaires ci-dessous seront immédiatement affichés sur la page d'accueil et la page À propos :",
      details: partners.map((p, idx) => ({
        label: `Partenaire #${idx + 1}`,
        value: `${p.name} — ${p.logo ? "Avec logo" : "Sans logo"}`,
      })),
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSavePartners,
    });
  }

  function updatePartner(index: number, patch: Partial<PartnerItem>) {
    setPartners((prev) => prev.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  }

  function addPartner() {
    setPartners((prev) => [
      ...prev,
      {
        id: `partenaire-${Date.now()}`,
        name: "Nouveau Partenaire",
        role: "Description ou rôle du partenaire",
      },
    ]);
  }

  function removePartner(index: number) {
    const target = partners[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer ce partenaire ?",
      description:
        "Ce partenaire et son logo téléversé (le cas échéant) seront retirés du site lors de l'enregistrement.",
      details: [
        { label: "Nom", value: target.name },
        { label: "Rôle", value: target.role },
      ],
      confirmLabel: "Oui, supprimer ce partenaire",
      onConfirm: () => {
        setPartners((prev) => prev.filter((_, i) => i !== index));
      },
    });
  }

  async function executeSaveProjects() {
    setSavingProjects(true);
    setProjectsMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects }),
      });
      const data = (await res.json()) as { projects?: ProjectItem[]; error?: string };
      if (!res.ok || !data.projects) {
        setProjectsMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setProjects(data.projects);
      setProjectsMsg({
        type: "ok",
        text: "Projets (recherche de financement & en cours) enregistrés en direct dans Supabase (/projets) !",
      });
    } catch {
      setProjectsMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingProjects(false);
    }
  }

  function saveProjects(e: React.FormEvent) {
    e.preventDefault();
    const fundingTotal = projects.filter((p) => p.status === "funding").length;
    const ongoingTotal = projects.filter((p) => p.status === "ongoing").length;
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour des projets ?",
      description:
        "La page /projets sera immédiatement mise à jour en ligne avec :",
      details: [
        { label: "Total projets", value: `${projects.length} projet(s)` },
        { label: "Recherche de financement", value: `${fundingTotal} projet(s)` },
        { label: "Projets en cours", value: `${ongoingTotal} projet(s)` },
      ],
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveProjects,
    });
  }

  function updateProject(index: number, patch: Partial<ProjectItem>) {
    setProjects((prev) => prev.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  }

  function addProject() {
    setProjects((prev) => [
      {
        id: `projet-${Date.now()}`,
        title: "Nouveau projet AC-VEDES",
        status: "funding",
        category: "Développement local",
        location: "Logbessou Sodikombo, Douala 5e",
        summary: "Décrivez l'objectif du projet et son impact pour la communauté...",
        needs: ["Besoin clé 1", "Besoin clé 2"],
      },
      ...prev,
    ]);
  }

  function removeProject(index: number) {
    const target = projects[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer ce projet ?",
      description:
        "Ce projet sera retiré de la liste (pensez à cliquer sur Enregistrer les projets pour valider sur le site).",
      details: [
        { label: "Projet", value: target.title },
        {
          label: "Statut",
          value: target.status === "funding" ? "Recherche de financement" : "En cours",
        },
      ],
      confirmLabel: "Oui, supprimer ce projet",
      onConfirm: () => {
        setProjects((prev) => prev.filter((_, i) => i !== index));
      },
    });
  }

  async function executeSaveSante() {
    setSavingSante(true);
    setSanteMsg(null);
    try {
      const res = await adminFetch("/api/admin/extras", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sante }),
      });
      const data = (await res.json()) as { sante?: SanteConfig; error?: string };
      if (!res.ok || !data.sante) {
        setSanteMsg({ type: "err", text: data.error ?? "Impossible d'enregistrer." });
        return;
      }
      setSante(data.sante);
      setSanteMsg({
        type: "ok",
        text: "Page Santé La Persévérance (infos & galerie) mise à jour en direct dans Supabase (/sante) !",
      });
    } catch {
      setSanteMsg({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingSante(false);
    }
  }

  function saveSante(e: React.FormEvent) {
    e.preventDefault();
    requestConfirm({
      variant: "confirm",
      title: "Confirmer la mise à jour de la page Santé ?",
      description:
        "Les informations et photos suivantes seront immédiatement publiées sur /sante :",
      details: [
        { label: "Promotrice / Responsable", value: sante.promoter },
        { label: "Téléphone CSP", value: sante.phone },
        { label: "Adresse", value: sante.address },
        { label: "Photos galerie", value: `${sante.gallery.length} photo(s)` },
      ],
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveSante,
    });
  }

  function removeSantePhoto(index: number) {
    const target = sante.gallery[index];
    if (!target) return;
    requestConfirm({
      variant: "danger",
      title: "Supprimer cette photo de la page Santé ?",
      description:
        "La photo sera retirée de la galerie et effacée de Supabase Storage lors de l'enregistrement.",
      details: [{ label: "Légende", value: target.caption }],
      confirmLabel: "Oui, supprimer la photo",
      onConfirm: () => {
        setSante((prev) => ({
          ...prev,
          gallery: prev.gallery.filter((_, i) => i !== index),
        }));
      },
    });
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

        {/* Habillage visuel (couleurs, taille & période automatique) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Date de début (optionnel)
            </label>
            <input
              type="date"
              value={greeting.startDate ?? ""}
              onChange={(e) =>
                setGreeting({ ...greeting, startDate: e.target.value || undefined })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Date de fin automatique (optionnel)
            </label>
            <input
              type="date"
              value={greeting.endDate ?? ""}
              onChange={(e) =>
                setGreeting({ ...greeting, endDate: e.target.value || undefined })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            />
          </div>
          <div className="flex items-end">
            <p className="text-[11px] text-slate-500 pb-1">
              Passée la date de fin, le popup se masque automatiquement sans supprimer le texte.
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Couleur du bandeau
            </label>
            <select
              value={greeting.theme ?? "navy"}
              onChange={(e) =>
                setGreeting({ ...greeting, theme: e.target.value as GreetingTheme })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="navy">Bleu Marine &amp; Or (AC-VEDES)</option>
              <option value="sky">Bleu Ciel (Crèche / Institutionnel)</option>
              <option value="green">Vert Forêt (ECO VEDES)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Taille du titre
            </label>
            <select
              value={greeting.titleSize ?? "lg"}
              onChange={(e) =>
                setGreeting({ ...greeting, titleSize: e.target.value as GreetingTitleSize })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="md">Normal</option>
              <option value="lg">Grand (recommandé)</option>
              <option value="xl">Très grand</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Couleur du texte
            </label>
            <select
              value={greeting.textTone ?? "dark"}
              onChange={(e) =>
                setGreeting({ ...greeting, textTone: e.target.value as GreetingTextTone })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="dark">Ardoise foncé (lisible)</option>
              <option value="navy">Bleu marine AC-VEDES</option>
              <option value="emerald">Vert forêt</option>
            </select>
          </div>
          <p className="sm:col-span-3 text-[11px] text-slate-500">
            Astuce mise en forme : entourez un mot de deux étoiles <code className="px-1 py-0.5 rounded bg-white border border-slate-200">**comme ceci**</code> pour le mettre en <strong>gras</strong> automatiquement.
          </p>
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

      {/* 2. GESTION DES OFFRES D'EMPLOI & FORMATIONS (/rejoindre) */}
      <form
        onSubmit={saveJobs}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
              Page /rejoindre en direct
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
              Offres d&apos;emploi, Formations &amp; Bénévolat ({jobs.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={addJob}
            className="px-4 py-2 rounded-full bg-[#DCFCE7] border border-[#16A34A]/30 text-[#15803D] text-xs font-bold hover:bg-[#16A34A] hover:text-white transition-colors cursor-pointer"
          >
            + Ajouter une offre / formation
          </button>
        </div>

        <div className="space-y-5">
          {jobs.map((job, idx) => (
            <div
              key={job.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-[#072347]">Offre #{idx + 1}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={job.open}
                      onChange={(e) => updateJob(idx, { open: e.target.checked })}
                      className="w-3.5 h-3.5 accent-[#16A34A]"
                    />
                    {job.open ? "Ouverte" : "Clôturée"}
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => removeJob(idx)}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Supprimer cette offre
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Titre</label>
                  <input
                    type="text"
                    value={job.title}
                    onChange={(e) => updateJob(idx, { title: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Type</label>
                  <select
                    value={job.type}
                    onChange={(e) => updateJob(idx, { type: e.target.value as JobType })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {JOB_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Durée / Contrat</label>
                  <input
                    type="text"
                    value={job.durationOrContract}
                    onChange={(e) => updateJob(idx, { durationOrContract: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Date limite / Statut</label>
                  <input
                    type="text"
                    value={job.deadline}
                    onChange={(e) => updateJob(idx, { deadline: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Lieu</label>
                  <input
                    type="text"
                    value={job.location}
                    onChange={(e) => updateJob(idx, { location: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Résumé</label>
                  <textarea
                    rows={3}
                    value={job.summary}
                    onChange={(e) => updateJob(idx, { summary: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Points clés (1 par ligne)
                  </label>
                  <textarea
                    rows={3}
                    value={job.highlights.join("\n")}
                    onChange={(e) =>
                      updateJob(idx, {
                        highlights: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-200/80">
                <img
                  src={job.image}
                  alt={job.title}
                  className="w-24 h-16 rounded-xl object-cover border border-slate-200 bg-white shrink-0"
                />
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Changer l&apos;affiche (l&apos;ancienne est supprimée automatiquement de Supabase)
                  </label>
                  <input
                    type="file"
                    disabled={uploadingImg}
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      void onUploadImage(
                        e,
                        (url) => {
                          updateJob(idx, { image: url });
                          setJobsMsg({
                            type: "ok",
                            text: "Affiche téléversée ! Cliquez sur Enregistrer les offres pour publier.",
                          });
                        },
                        (msg) => setJobsMsg({ type: "err", text: msg })
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {jobsMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              jobsMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {jobsMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingJobs || uploadingImg}
          className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingJobs ? "Enregistrement..." : "Enregistrer les offres & formations"}
        </button>
      </form>

      {/* 3. GESTION COMPLÈTE DE LA CRÈCHE LE CIEL BLEU */}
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

      {/* 4. GESTION DES PARTENAIRES & LOGOS (ACCUEIL & À PROPOS) */}
      <form
        onSubmit={savePartners}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077CC]">
              Accueil &amp; Page À propos en direct
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
              Partenaires officiels &amp; Logos ({partners.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={addPartner}
            className="px-4 py-2 rounded-full bg-[#EFF6FF] border border-[#0077CC]/30 text-[#0077CC] text-xs font-bold hover:bg-[#0077CC] hover:text-white transition-colors cursor-pointer"
          >
            + Ajouter un partenaire
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {partners.map((partner, idx) => (
            <div
              key={partner.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#072347]">
                  Partenaire #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removePartner(idx)}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Supprimer
                </button>
              </div>

              <div className="flex items-center gap-3.5">
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-16 h-16 rounded-xl object-contain bg-white border border-slate-200 p-1 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-[#072347] text-[#FDE047] flex items-center justify-center font-display text-xs font-bold shrink-0">
                    {partner.name.slice(0, 5)}
                  </div>
                )}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <input
                    type="text"
                    value={partner.name}
                    onChange={(e) => updatePartner(idx, { name: e.target.value })}
                    placeholder="Nom du partenaire (ex. C.I.E.LO)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={partner.role}
                    onChange={(e) => updatePartner(idx, { role: e.target.value })}
                    placeholder="Description / Rôle"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <input
                type="url"
                value={partner.website ?? ""}
                onChange={(e) =>
                  updatePartner(idx, { website: e.target.value.trim() || undefined })
                }
                placeholder="Site web (optionnel, ex. https://...)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-semibold text-slate-600">
                    Logo du partenaire (JPG, PNG, WebP)
                  </label>
                  {partner.logo && (
                    <button
                      type="button"
                      onClick={() => updatePartner(idx, { logo: undefined })}
                      className="text-[11px] font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      Retirer logo
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  disabled={uploadingImg}
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) =>
                    void onUploadImage(
                      e,
                      (url) => {
                        updatePartner(idx, { logo: url });
                        setPartnersMsg({
                          type: "ok",
                          text: `Logo ajouté pour ${partner.name} ! Cliquez sur Enregistrer les partenaires pour publier.`,
                        });
                      },
                      (msg) => setPartnersMsg({ type: "err", text: msg })
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
                />
              </div>
            </div>
          ))}
        </div>

        {partnersMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              partnersMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {partnersMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingPartners || uploadingImg}
          className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingPartners ? "Enregistrement..." : "Enregistrer les partenaires"}
        </button>
      </form>

      {/* 5. GESTION DES PROJETS (RECHERCHE DE FINANCEMENT & EN COURS) */}
      <form
        onSubmit={saveProjects}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#EAB308]">
              Page /projets en direct
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
              Projets à financer &amp; Projets en cours ({projects.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={addProject}
            className="px-4 py-2 rounded-full bg-[#FEF9C3] border border-[#EAB308]/45 text-[#072347] text-xs font-bold hover:bg-[#FACC15] transition-colors cursor-pointer"
          >
            + Ajouter un projet
          </button>
        </div>

        <div className="space-y-4">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#072347]">
                  Projet #{idx + 1} ·{" "}
                  <span
                    className={
                      proj.status === "funding" ? "text-[#B45309]" : "text-[#15803D]"
                    }
                  >
                    {proj.status === "funding"
                      ? "À la recherche de financement"
                      : "En cours"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeProject(idx)}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Supprimer ce projet
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Titre du projet
                  </label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => updateProject(idx, { title: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Statut
                  </label>
                  <select
                    value={proj.status}
                    onChange={(e) =>
                      updateProject(idx, { status: e.target.value as ProjectStatus })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    <option value="funding">À la recherche de financement</option>
                    <option value="ongoing">Projet en cours</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Catégorie
                  </label>
                  <input
                    type="text"
                    value={proj.category}
                    onChange={(e) => updateProject(idx, { category: e.target.value })}
                    placeholder="Ex. Eau & Santé, Sport..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={proj.location}
                    onChange={(e) => updateProject(idx, { location: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Budget estimé (optionnel)
                  </label>
                  <input
                    type="text"
                    value={proj.budget ?? ""}
                    onChange={(e) =>
                      updateProject(idx, { budget: e.target.value.trim() || undefined })
                    }
                    placeholder="Ex. 3 500 000 FCFA"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={proj.summary}
                    onChange={(e) => updateProject(idx, { summary: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Besoins / Détails clés (1 par ligne)
                  </label>
                  <textarea
                    rows={3}
                    value={proj.needs.join("\n")}
                    onChange={(e) =>
                      updateProject(idx, {
                        needs: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200/80">
                {proj.image ? (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-20 h-14 rounded-xl object-cover border border-slate-200 bg-white shrink-0"
                  />
                ) : (
                  <span className="px-3 py-2 rounded-xl bg-white border border-dashed border-slate-300 text-[11px] text-slate-500">
                    Sans photo (bandeau illustré auto)
                  </span>
                )}
                <div className="flex-1 min-w-[200px]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label className="text-[11px] font-semibold text-slate-600">
                      Photo du projet (optionnel)
                    </label>
                    {proj.image && (
                      <button
                        type="button"
                        onClick={() => updateProject(idx, { image: undefined })}
                        className="text-[11px] font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                      >
                        Retirer photo
                      </button>
                    )}
                  </div>
                  <input
                    type="file"
                    disabled={uploadingImg}
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      void onUploadImage(
                        e,
                        (url) => {
                          updateProject(idx, { image: url });
                          setProjectsMsg({
                            type: "ok",
                            text: "Photo ajoutée ! Cliquez sur Enregistrer les projets pour publier.",
                          });
                        },
                        (msg) => setProjectsMsg({ type: "err", text: msg })
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {projectsMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              projectsMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {projectsMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingProjects || uploadingImg}
          className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingProjects ? "Enregistrement..." : "Enregistrer les projets"}
        </button>
      </form>

      {/* 6. GESTION DE LA PAGE SANTÉ LA PERSÉVÉRANCE (/sante) */}
      <form
        onSubmit={saveSante}
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
            Page /sante en direct
          </span>
          <h2 className="font-display text-2xl font-semibold text-[#072347] mt-0.5">
            Centre de Santé La Persévérance : infos &amp; galerie photos ({sante.gallery.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Responsable / Promotrice
            </label>
            <input
              type="text"
              value={sante.promoter}
              onChange={(e) => setSante({ ...sante, promoter: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Téléphone direct CSP
            </label>
            <input
              type="text"
              value={sante.phone}
              onChange={(e) => setSante({ ...sante, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#072347] mb-1">
              Adresse
            </label>
            <input
              type="text"
              value={sante.address}
              onChange={(e) => setSante({ ...sante, address: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FEF2F2]/60 border border-[#DC2626]/20 rounded-2xl p-4">
          <input
            type="text"
            value={newSanteCaption}
            onChange={(e) => setNewSanteCaption(e.target.value)}
            placeholder="Légende de la nouvelle photo Santé..."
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
                  setSante((prev) => ({
                    ...prev,
                    gallery: [
                      ...prev.gallery,
                      {
                        src: url,
                        caption:
                          newSanteCaption.trim() ||
                          "Centre de Santé La Persévérance — AC-VEDES",
                      },
                    ],
                  }));
                  setNewSanteCaption("");
                  setSanteMsg({
                    type: "ok",
                    text: "Photo ajoutée ! Cliquez sur Enregistrer la page Santé pour publier.",
                  });
                },
                (msg) => setSanteMsg({ type: "err", text: msg })
              )
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs file:mr-2 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sante.gallery.map((g, idx) => (
            <div
              key={`${g.src}-${idx}`}
              className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
            >
              <img src={g.src} alt={g.caption} className="w-full h-28 object-cover object-top" />
              <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                <p className="text-[11px] text-slate-600 line-clamp-2">{g.caption}</p>
                <button
                  type="button"
                  onClick={() => removeSantePhoto(idx)}
                  className="self-start text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Supprimer photo
                </button>
              </div>
            </div>
          ))}
        </div>

        {santeMsg && (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-medium border ${
              santeMsg.type === "ok"
                ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {santeMsg.text}
          </div>
        )}

        <button
          type="submit"
          disabled={savingSante || uploadingImg}
          className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {savingSante ? "Enregistrement..." : "Enregistrer la page Santé"}
        </button>
      </form>
    </div>
  );
}
