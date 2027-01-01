"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { NewsCategory, NewsPost, formatDateFr } from "@/lib/data";
import type { AdminProfile, SiteSettings } from "@/lib/supabase-server";
import type { CrecheConfig, GreetingConfig, JobOffer, PartnerItem, ProjectItem, SanteConfig } from "@/lib/extras-types";
import { AdminExtrasTab } from "./admin-extras-tab";
import { AdminConfirmModal, type AdminConfirmRequest } from "./admin-confirm-modal";

const GALLERY_PRESETS = [
  { label: "Collecte triée (tricycle)", src: "/images/collecte-triee-tricycle.jpeg" },
  { label: "Crèche Le Ciel Bleu (bâtiment)", src: "/images/creche-batiment-equipe.jpeg" },
  { label: "Crèche Inscriptions 2026–2027", src: "/images/creche-affiche-officielle.jpeg" },
  { label: "Centre Santé La Persévérance", src: "/images/centre-sante-perseverance.jpeg" },
  { label: "Équipe nettoyage pro", src: "/images/hero-equipe-nettoyage.jpeg" },
  { label: "Équipe nettoyage rue", src: "/images/equipe-rue-nettoyage.jpeg" },
  { label: "Bon début de semaine", src: "/images/actu-bon-debut-semaine.jpeg" },
  { label: "Ludothèque L.I.C JEUX", src: "/images/actu-ludotheque-voiture.jpeg" },
  { label: "Badge L.I.C JEUX", src: "/images/logo-lic-badge.png" },
  { label: "Vœux ECO VEDES", src: "/images/actu-noel-ecovedes.jpeg" },
];

const CATEGORIES: NewsCategory[] = [
  "ECO VEDES",
  "L.I.C JEUX",
  "Santé La Persévérance",
  "Sport & Loisirs",
  "Crèche Le Ciel Bleu",
  "Communauté",
];

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

type AdminTab = "posts" | "extras" | "settings" | "profile";

function readCsrfCookie(): string | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";").map((c) => c.trim());
  for (const part of parts) {
    if (part.startsWith("__Host-acvedes_csrf=")) {
      return decodeURIComponent(part.slice("__Host-acvedes_csrf=".length));
    }
    if (part.startsWith("acvedes_csrf=")) {
      return decodeURIComponent(part.slice("acvedes_csrf=".length));
    }
  }
  return null;
}

async function getCsrfToken(forceRefresh = false): Promise<string | null> {
  if (!forceRefresh) {
    const existing = readCsrfCookie();
    if (existing) return existing;
  }
  const res = await fetch("/api/admin/csrf", {
    cache: "no-store",
    credentials: "same-origin",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { csrfToken?: string };
  return readCsrfCookie() ?? data.csrfToken ?? null;
}

async function adminFetch(url: string, init: RequestInit): Promise<Response> {
  const token = await getCsrfToken(false);
  const headers = new Headers(init.headers);
  if (token) headers.set("x-csrf-token", token);
  let res = await fetch(url, { ...init, headers, credentials: "same-origin" });
  if (res.status === 403) {
    const fresh = await getCsrfToken(true);
    if (fresh) headers.set("x-csrf-token", fresh);
    res = await fetch(url, { ...init, headers, credentials: "same-origin" });
  }
  return res;
}

export function AdminPublisherClient({
  adminEmail,
  initialPosts,
  initialSettings,
  initialProfile,
  initialGreeting,
  initialCreche,
  initialJobs,
  initialPartners,
  initialProjects,
  initialSante,
  dbConnected,
}: {
  adminEmail: string;
  initialPosts: NewsPost[];
  initialSettings: SiteSettings;
  initialProfile: AdminProfile;
  initialGreeting: GreetingConfig;
  initialCreche: CrecheConfig;
  initialJobs: JobOffer[];
  initialPartners: PartnerItem[];
  initialProjects: ProjectItem[];
  initialSante: SanteConfig;
  dbConnected: boolean;
}) {
  const [posts, setPosts] = useState<NewsPost[]>(initialPosts);
  const [savedSettings, setSavedSettings] = useState<SiteSettings>(initialSettings);
  const [savedProfile, setSavedProfile] = useState<AdminProfile>(initialProfile);

  const [activeTab, setActiveTab] = useState<AdminTab>("posts");
  const [loggingOut, setLoggingOut] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  // --- Onglet Publications ---
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NewsCategory>("ECO VEDES");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(GALLERY_PRESETS[0].src);
  const [featured, setFeatured] = useState(false);
  const [filterCat, setFilterCat] = useState<"Tous" | NewsCategory>("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmModal, setConfirmModal] = useState<AdminConfirmRequest | null>(null);
  const [postStatus, setPostStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // --- Onglet Infos Site ---
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(initialSettings);
  const [settingsStatus, setSettingsStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // --- Onglet Profil Admin ---
  const [draftProfile, setDraftProfile] = useState<AdminProfile>({
    ...initialProfile,
    email: initialProfile.email || adminEmail,
  });
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [connectedEmail, setConnectedEmail] = useState(adminEmail);
  const [profileStatus, setProfileStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = filterCat === "Tous" || p.category === filterCat;
      const queryOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [posts, filterCat, searchQuery]);

  function resetPostForm() {
    setEditingId(null);
    setTitle("");
    setCategory("ECO VEDES");
    setExcerpt("");
    setContent("");
    setImage(GALLERY_PRESETS[0].src);
    setFeatured(false);
  }

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (publicUrl: string) => void,
    onError: (msg: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      onError("Format non supporté. Utilisez JPG, PNG ou WebP.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onError("Image trop lourde (max 2 Mo).");
      return;
    }

    setUploadingImg(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await adminFetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onError(data.error ?? "Échec de l'envoi de l'image.");
        return;
      }
      onSuccess(data.url);
    } catch {
      onError("Erreur réseau lors de l'envoi de l'image.");
    } finally {
      setUploadingImg(false);
      e.target.value = "";
    }
  }

  async function executePublish() {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    setSavingPost(true);
    setPostStatus(null);
    try {
      const payload = {
        title: trimmedTitle,
        category,
        excerpt: excerpt.trim() || trimmedContent.slice(0, 160),
        content: trimmedContent,
        image,
        featured,
      };

      const res = editingId
        ? await adminFetch(`/api/admin/posts/${encodeURIComponent(editingId)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await adminFetch("/api/admin/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = (await res.json()) as { post?: NewsPost; error?: string };
      if (!res.ok || !data.post) {
        setPostStatus({ type: "err", text: data.error ?? "Erreur lors de l'enregistrement." });
        return;
      }

      const saved = data.post;
      if (editingId) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === saved.id
              ? saved
              : saved.featured
              ? { ...p, featured: false }
              : p
          )
        );
        setPostStatus({ type: "ok", text: "Publication mise à jour en base de données !" });
      } else {
        setPosts((prev) =>
          saved.featured
            ? [saved, ...prev.map((p) => ({ ...p, featured: false }))]
            : [saved, ...prev]
        );
        setPostStatus({
          type: "ok",
          text: "Publication enregistrée ! Elle est maintenant visible en ligne par tous les visiteurs.",
        });
      }
      resetPostForm();
    } catch {
      setPostStatus({ type: "err", text: "Erreur réseau. Veuillez réessayer." });
    } finally {
      setSavingPost(false);
    }
  }

  function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) {
      setPostStatus({ type: "err", text: "Le titre et le contenu sont obligatoires." });
      return;
    }

    setConfirmModal({
      variant: "confirm",
      title: editingId
        ? "Confirmer la modification de cette publication ?"
        : "Confirmer la publication en ligne ?",
      description: editingId
        ? "Vérifiez le récapitulatif ci-dessous avant d'appliquer les modifications sur le site public."
        : "Cette publication sera immédiatement visible sur le site AC-VEDES.",
      details: [
        { label: "Titre", value: trimmedTitle },
        { label: "Département", value: category },
        {
          label: "Résumé",
          value: (excerpt.trim() || trimmedContent).slice(0, 140),
        },
        {
          label: "Mise en avant",
          value: featured ? "Oui (Action phare en tête)" : "Standard",
        },
      ],
      confirmLabel: editingId ? "Confirmer la modification" : "Confirmer et publier",
      onConfirm: executePublish,
    });
  }

  function handleEditPost(post: NewsPost) {
    setEditingId(post.id);
    setTitle(post.title);
    setCategory(post.category);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setImage(post.image);
    setFeatured(Boolean(post.featured));
    setPostStatus(null);
    window.scrollTo({ top: 180, behavior: "smooth" });
  }

  async function handleSwapPosition(postId: string, direction: "up" | "down" | "top") {
    const idx = posts.findIndex((p) => p.id === postId);
    if (idx === -1) return;

    const targetIdx =
      direction === "top" ? 0 : direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= posts.length || targetIdx === idx) return;

    // Swap positions cleanly without ever deleting any post
    const next = [...posts];
    const temp = next[targetIdx];
    next[targetIdx] = next[idx];
    next[idx] = temp;

    const prevPosts = posts;
    setPosts(next.map((p, i) => ({ ...p, featured: i === 0 })));
    setReordering(true);
    setPostStatus(null);

    try {
      const res = await adminFetch("/api/admin/posts/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: next.map((p) => p.id) }),
      });
      const data = (await res.json()) as { posts?: NewsPost[]; error?: string };
      if (!res.ok || !data.posts) {
        setPosts(prevPosts);
        setPostStatus({
          type: "err",
          text: data.error ?? "Impossible de changer la position.",
        });
        return;
      }
      setPosts(data.posts);
      setPostStatus({
        type: "ok",
        text: "Ordre d'affichage mis à jour ! Les 4 premières publications s'affichent sur la page d'accueil.",
      });
    } catch {
      setPosts(prevPosts);
      setPostStatus({ type: "err", text: "Erreur réseau lors du changement de position." });
    } finally {
      setReordering(false);
    }
  }

  async function handleDeletePost(id: string) {
    setPostStatus(null);
    try {
      const res = await adminFetch(`/api/admin/posts/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setPostStatus({ type: "err", text: data.error ?? "Suppression impossible." });
        return;
      }
      setPosts((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) resetPostForm();
      setPostStatus({ type: "ok", text: "Publication supprimée de la base de données." });
    } catch {
      setPostStatus({ type: "err", text: "Erreur réseau lors de la suppression." });
    }
  }

  function requestDeletePost(post: NewsPost) {
    setConfirmModal({
      variant: "danger",
      title: "Supprimer définitivement cette publication ?",
      description:
        "Attention : cette action est irréversible. La publication et sa photo téléversée (le cas échéant) seront définitivement retirées du site.",
      details: [
        { label: "Titre", value: post.title },
        { label: "Département", value: post.category },
        { label: "Date", value: formatDateFr(post.date) },
      ],
      confirmLabel: "Oui, supprimer définitivement",
      onConfirm: () => handleDeletePost(post.id),
    });
  }

  async function executeSaveSettings() {
    setSavingSettings(true);
    setSettingsStatus(null);
    try {
      const res = await adminFetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draftSettings),
      });
      const data = (await res.json()) as { settings?: SiteSettings; error?: string };
      if (!res.ok || !data.settings) {
        setSettingsStatus({
          type: "err",
          text: data.error ?? "Impossible d'enregistrer les paramètres.",
        });
        return;
      }
      setSavedSettings(data.settings);
      setDraftSettings(data.settings);
      setSettingsStatus({
        type: "ok",
        text: "Paramètres de l'association enregistrés dans Supabase !",
      });
    } catch {
      setSettingsStatus({ type: "err", text: "Erreur réseau." });
    } finally {
      setSavingSettings(false);
    }
  }

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setConfirmModal({
      variant: "confirm",
      title: "Confirmer la mise à jour des informations du site ?",
      description: "Les informations suivantes seront mises à jour dans Supabase :",
      details: [
        { label: "Responsable", value: draftSettings.presidentName },
        { label: "Tél. ECO VEDES", value: draftSettings.phoneEco },
        { label: "Tél. Direction / L.I.C", value: draftSettings.phonePresident },
        { label: "E-mail", value: draftSettings.email },
        { label: "Code Marchand", value: draftSettings.merchantCode },
        { label: "Ménages accompagnés", value: `${draftSettings.householdsTotal} (${draftSettings.householdsPaying} payants)` },
      ],
      confirmLabel: "Confirmer et enregistrer",
      onConfirm: executeSaveSettings,
    });
  }

  async function executeSaveProfile(currentPassword?: string): Promise<string | void> {
    setSavingProfile(true);
    setProfileStatus(null);
    try {
      const res = await adminFetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...draftProfile,
          currentPassword: currentPassword ?? "",
          newPassword: newPassword,
          confirmPassword: confirmNewPassword,
        }),
      });
      const data = (await res.json()) as {
        profile?: AdminProfile;
        emailChanged?: boolean;
        passwordChanged?: boolean;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        const errText = data.error ?? "Impossible d'enregistrer le profil.";
        if (currentPassword !== undefined) {
          return errText;
        }
        setProfileStatus({ type: "err", text: errText });
        return;
      }
      setSavedProfile(data.profile);
      setDraftProfile(data.profile);
      if (data.emailChanged) {
        setConnectedEmail(data.profile.email);
      }
      setNewPassword("");
      setConfirmNewPassword("");
      setShowNewPwd(false);

      const parts: string[] = ["Profil administrateur enregistré dans Supabase"];
      if (data.emailChanged) parts.push("nouvelle adresse e-mail de connexion activée");
      if (data.passwordChanged) parts.push("mot de passe mis à jour (chiffré scrypt)");
      setProfileStatus({ type: "ok", text: `${parts.join(" · ")} !` });
    } catch {
      const errText = "Erreur réseau.";
      if (currentPassword !== undefined) return errText;
      setProfileStatus({ type: "err", text: errText });
    } finally {
      setSavingProfile(false);
    }
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileStatus(null);
    const trimmedEmail = draftProfile.email.trim().toLowerCase();
    if (!draftProfile.fullName.trim() || !trimmedEmail || !trimmedEmail.includes("@")) {
      setProfileStatus({ type: "err", text: "Le nom complet et une adresse e-mail valide sont obligatoires." });
      return;
    }

    const emailChanged = trimmedEmail !== (savedProfile.email || connectedEmail).trim().toLowerCase();
    const passwordChanging = newPassword.length > 0 || confirmNewPassword.length > 0;

    if (passwordChanging) {
      if (newPassword.length < 8) {
        setProfileStatus({
          type: "err",
          text: "Le nouveau mot de passe doit contenir au moins 8 caractères.",
        });
        return;
      }
      if (newPassword !== confirmNewPassword) {
        setProfileStatus({
          type: "err",
          text: "Les deux mots de passe saisis ne correspondent pas.",
        });
        return;
      }
    }

    const needsPasswordCheck = emailChanged || passwordChanging;
    const details = [
      { label: "Nom complet", value: draftProfile.fullName },
      { label: "Fonction", value: draftProfile.role },
      {
        label: "Adresse e-mail",
        value: emailChanged ? `${savedProfile.email} → ${trimmedEmail}` : trimmedEmail,
      },
      { label: "Téléphone", value: draftProfile.phone },
    ];
    if (passwordChanging) {
      details.push({ label: "Mot de passe", value: "Sera modifié (chiffré en base de données)" });
    }

    setConfirmModal({
      variant: "confirm",
      title: needsPasswordCheck
        ? "Confirmez avec votre mot de passe actuel"
        : "Confirmer la modification de votre profil ?",
      description: needsPasswordCheck
        ? "Par sécurité, saisissez votre mot de passe actuel pour valider la modification de vos identifiants de connexion :"
        : "Vérifiez vos informations administrateur avant de valider :",
      details,
      requirePassword: needsPasswordCheck,
      passwordLabel: passwordChanging
        ? "Ancien mot de passe (actuel) *"
        : "Mot de passe actuel *",
      confirmLabel: needsPasswordCheck ? "Valider et sécuriser" : "Confirmer la modification",
      onConfirm: (pwd) => executeSaveProfile(pwd),
    });
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await adminFetch("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.reload();
    }
  }

  return (
    <section className="py-4 sm:py-8 px-3 sm:px-6 bg-[#FAFAF7]">
      <div className="max-w-[1200px] mx-auto space-y-5 sm:space-y-7">
        {/* Alerte si variables Supabase pas encore renseignées */}
        {!dbConnected && (
          <div className="rounded-2xl bg-amber-50 border border-amber-300 px-5 py-4 text-xs sm:text-sm text-amber-900">
            <strong>Base de données Supabase non connectée :</strong> ajoutez{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> et{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> dans Vercel / <code>.env.local</code> pour activer l&apos;enregistrement en temps réel.
          </div>
        )}

        {/* Barre supérieure Admin (responsive) */}
        <div className="rounded-3xl bg-[#072347] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={savedProfile.avatar}
              alt={savedProfile.fullName}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-[#FACC15] bg-white shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    dbConnected ? "bg-[#22C55E]" : "bg-amber-400"
                  }`}
                />
                <p className="font-display font-semibold text-base sm:text-lg text-white truncate">
                  {savedProfile.fullName}
                </p>
              </div>
              <p className="text-xs text-slate-300 truncate">
                {savedProfile.role} • <span className="text-[#FDE047]">{connectedEmail}</span>
                {dbConnected ? " • Supabase connecté" : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/actualites"
              className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/15 transition-colors"
            >
              Voir Actualités →
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/15 transition-colors"
            >
              Accueil site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-4 py-2 rounded-full bg-[#FACC15] text-[#072347] text-xs font-bold hover:bg-[#FDE047] transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingOut ? "Déconnexion..." : "Se déconnecter"}
            </button>
          </div>
        </div>

        {/* Navigation par onglets (scrollable sur mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("posts")}
            className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "posts"
                ? "bg-[#072347] text-[#FDE047] shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            Publications ({posts.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("extras")}
            className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "extras"
                ? "bg-[#072347] text-[#FDE047] shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7l3-7z" />
            </svg>
            Projets, Crèche, Emplois &amp; Partenaires
          </button>

          <button
            type="button"
            onClick={() => {
              setDraftSettings(savedSettings);
              setSettingsStatus(null);
              setActiveTab("settings");
            }}
            className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "settings"
                ? "bg-[#072347] text-[#FDE047] shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
            Infos &amp; Chiffres du site
          </button>

          <button
            type="button"
            onClick={() => {
              setDraftProfile({ ...savedProfile, email: savedProfile.email || adminEmail });
              setProfileStatus(null);
              setActiveTab("profile");
            }}
            className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "profile"
                ? "bg-[#072347] text-[#FDE047] shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Mon Profil Admin
          </button>
        </div>

        {/* ONGLET 1 : PUBLICATIONS */}
        {activeTab === "posts" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-7 items-start">
            <form
              onSubmit={handlePublish}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[#072347]">
                  {editingId ? "Modifier la publication" : "Nouvelle publication"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetPostForm}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-bold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                    Annuler / Nouvelle publication
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Titre de la publication *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex. Campagne de nettoyage à Logbessou ce samedi"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Département / Catégorie *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as NewsCategory)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#0077CC]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Importer une affiche / photo (max 2 Mo)
                  </label>
                  <input
                    type="file"
                    disabled={uploadingImg}
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      void handleImageUpload(
                        e,
                        (url) => {
                          setImage(url);
                          setPostStatus({ type: "ok", text: "Image envoyée dans le cloud Supabase !" });
                        },
                        (msg) => setPostStatus({ type: "err", text: msg })
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white file:mr-3 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Ou choisir un visuel existant
                </label>
                <div className="flex flex-wrap gap-2">
                  {GALLERY_PRESETS.map((preset) => (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() => setImage(preset.src)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                        image === preset.src
                          ? "bg-[#072347] text-[#FDE047] border-[#072347]"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0077CC]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Résumé court (optionnel)
                </label>
                <input
                  type="text"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="1 à 2 phrases d'accroche..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Contenu complet *
                </label>
                <textarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Rédigez le texte de votre actualité, date, lieu et informations utiles..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[#072347] cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#072347]"
                />
                Mettre cette publication à la une (Action phare)
              </label>

              {postStatus && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                    postStatus.type === "ok"
                      ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  {postStatus.text}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={savingPost || uploadingImg}
                  className="av-btn-primary w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  {savingPost
                    ? "Enregistrement..."
                    : editingId
                    ? "Enregistrer les modifications"
                    : "Publier maintenant"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetPostForm}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="px-5 py-3 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Aperçu en direct
                </div>
                <div className="h-48 bg-slate-100 overflow-hidden">
                  <img src={image} alt="Aperçu" className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0077CC]">
                    {category} {featured ? "• À la une" : ""}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#072347]">
                    {title || "Titre de votre future publication"}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 line-clamp-3">
                    {excerpt ||
                      content ||
                      "Votre résumé ou texte apparaîtra ici dès que vous commencez à écrire."}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#072347]">
                    Ordre &amp; Publications ({filteredPosts.length})
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Les positions <strong>#1 à #4</strong> s&apos;affichent sur l&apos;accueil (#1 en grande affiche phare). Utilisez les flèches pour inverser deux positions sans rien supprimer.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher une actu..."
                    className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs focus:outline-none focus:border-[#0077CC]"
                  />
                  <select
                    value={filterCat}
                    onChange={(e) => setFilterCat(e.target.value as "Tous" | NewsCategory)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white focus:outline-none focus:border-[#0077CC]"
                  >
                    <option value="Tous">Tous les pôles</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {filteredPosts.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">
                    Aucune publication trouvée.
                  </p>
                ) : (
                  <ul className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                    {filteredPosts.map((p) => {
                      const pos = posts.findIndex((item) => item.id === p.id);
                      const rank = pos + 1;
                      const isHomeMain = rank === 1;
                      const isHomeSide = rank >= 2 && rank <= 4;
                      return (
                        <li
                          key={p.id}
                          className={`p-3 rounded-xl border space-y-2 ${
                            isHomeMain
                              ? "bg-[#FEFCE8]/80 border-[#EAB308]/45"
                              : isHomeSide
                              ? "bg-[#EFF6FF]/70 border-[#0077CC]/25"
                              : "bg-slate-50 border-slate-200/80"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                isHomeMain
                                  ? "bg-[#072347] text-[#FDE047]"
                                  : isHomeSide
                                  ? "bg-[#0077CC] text-white"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {isHomeMain
                                ? "#1 · Accueil (Phare)"
                                : isHomeSide
                                ? `#${rank} · Accueil`
                                : `#${rank} · Actualités`}
                            </span>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={reordering || pos <= 0}
                                onClick={() => void handleSwapPosition(p.id, "up")}
                                title="Monter d'une position (inverser avec celle du dessus)"
                                aria-label="Monter d'une position"
                                className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-[#072347] hover:border-[#0077CC] hover:text-[#0077CC] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                              >
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="m18 15-6-6-6 6" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                disabled={reordering || pos >= posts.length - 1}
                                onClick={() => void handleSwapPosition(p.id, "down")}
                                title="Descendre d'une position (inverser avec celle du dessous)"
                                aria-label="Descendre d'une position"
                                className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-[#072347] hover:border-[#0077CC] hover:text-[#0077CC] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                              >
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="m6 9 6 6 6-6" />
                                </svg>
                              </button>
                              {!isHomeMain && (
                                <button
                                  type="button"
                                  disabled={reordering}
                                  onClick={() => void handleSwapPosition(p.id, "top")}
                                  title="Inverser directement avec la position #1 (Accueil Phare)"
                                  className="px-2 h-7 rounded-lg bg-[#FEF9C3] border border-[#EAB308]/50 text-[#072347] text-[10px] font-bold hover:bg-[#FACC15] disabled:opacity-35 cursor-pointer"
                                >
                                  #1
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={p.image}
                                alt={p.title}
                                className="w-11 h-11 rounded-lg object-cover shrink-0 border border-slate-200"
                              />
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-semibold text-[#072347] truncate">
                                  {p.title}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                  {p.category} • {formatDateFr(p.date)}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEditPost(p)}
                                className="text-xs font-semibold text-[#0077CC] hover:underline cursor-pointer"
                              >
                                Modifier
                              </button>
                              <button
                                type="button"
                                onClick={() => requestDeletePost(p)}
                                className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                              >
                                Supprimer
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ONGLET 1B : CRÈCHE & VŒUX 2027 */}
        {activeTab === "extras" && (
          <AdminExtrasTab
            initialGreeting={initialGreeting}
            initialCreche={initialCreche}
            initialJobs={initialJobs}
            initialPartners={initialPartners}
            initialProjects={initialProjects}
            initialSante={initialSante}
            adminFetch={adminFetch}
            onUploadImage={handleImageUpload}
            uploadingImg={uploadingImg}
            requestConfirm={setConfirmModal}
          />
        )}

        {/* ONGLET 2 : INFOS & CHIFFRES DU SITE */}
        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-6"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#072347]">
                Informations &amp; Chiffres clés AC-VEDES
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Toute modification enregistrée ici est immédiatement sauvegardée dans Supabase et visible sur le site.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Président exécutif / Responsable
                </label>
                <input
                  type="text"
                  value={draftSettings.presidentName}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, presidentName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Téléphones Direction / L.I.C
                </label>
                <input
                  type="text"
                  value={draftSettings.phonePresident}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, phonePresident: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Téléphone ECO VEDES
                </label>
                <input
                  type="text"
                  value={draftSettings.phoneEco}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, phoneEco: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  E-mail officiel
                </label>
                <input
                  type="email"
                  value={draftSettings.email}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Code Marchand Mobile Money
                </label>
                <input
                  type="text"
                  value={draftSettings.merchantCode}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, merchantCode: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Slogan officiel
                </label>
                <input
                  type="text"
                  value={draftSettings.slogan}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, slogan: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-[#16A34A] mb-3">
                Chiffres clés ECO VEDES
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Ménages accompagnés
                  </label>
                  <input
                    type="text"
                    value={draftSettings.householdsTotal}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, householdsTotal: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Ménages contributeurs
                  </label>
                  <input
                    type="text"
                    value={draftSettings.householdsPaying}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, householdsPaying: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Agents volontaires rémunérés
                  </label>
                  <input
                    type="text"
                    value={draftSettings.agentsCount}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, agentsCount: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
              </div>
            </div>

            {settingsStatus && (
              <div
                className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                  settingsStatus.type === "ok"
                    ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                {settingsStatus.text}
              </div>
            )}

            <button
              type="submit"
              disabled={savingSettings}
              className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {savingSettings ? "Enregistrement..." : "Enregistrer les informations"}
            </button>
          </form>
        )}

        {/* ONGLET 3 : MON PROFIL ADMIN */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-7 items-start">
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <h2 className="font-display text-2xl font-semibold text-[#072347]">
                Modifier mon profil administrateur
              </h2>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-100">
                <img
                  src={draftProfile.avatar}
                  alt={draftProfile.fullName}
                  className="w-18 h-18 rounded-full object-cover ring-2 ring-[#FACC15] bg-slate-50 shrink-0"
                />
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Photo de profil (JPG, PNG, WebP — max 2 Mo)
                  </label>
                  <input
                    type="file"
                    disabled={uploadingImg}
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      void handleImageUpload(
                        e,
                        (url) => {
                          setDraftProfile({ ...draftProfile, avatar: url });
                          setProfileStatus({ type: "ok", text: "Photo de profil envoyée ! Cliquez sur Enregistrer." });
                        },
                        (msg) => setProfileStatus({ type: "err", text: msg })
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white file:mr-3 file:rounded-full file:border-0 file:bg-[#FEF9C3] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#072347]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={draftProfile.fullName}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, fullName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Fonction / Rôle
                  </label>
                  <input
                    type="text"
                    value={draftProfile.role}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, role: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Adresse e-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={draftProfile.email}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={draftProfile.phone}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#072347] mb-1.5">
                  Bio / Note interne
                </label>
                <textarea
                  rows={3}
                  value={draftProfile.bio}
                  onChange={(e) =>
                    setDraftProfile({ ...draftProfile, bio: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                />
              </div>

              {/* Bloc changement de mot de passe */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#072347]">
                      Changer le mot de passe (optionnel)
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Laissez vide si vous ne souhaitez pas le modifier. Votre ancien mot de passe sera demandé à la validation.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNewPwd((v) => !v)}
                    className="text-xs font-semibold text-[#0077CC] shrink-0 cursor-pointer"
                  >
                    {showNewPwd ? "Masquer" : "Voir"}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#072347] mb-1">
                      Nouveau mot de passe (8 car. min)
                    </label>
                    <input
                      type={showNewPwd ? "text" : "password"}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#072347] mb-1">
                      Confirmer le nouveau mot de passe
                    </label>
                    <input
                      type={showNewPwd ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0077CC]"
                    />
                  </div>
                </div>
              </div>

              {profileStatus && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                    profileStatus.type === "ok"
                      ? "bg-[#DCFCE7] border-[#16A34A]/30 text-[#15803D]"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  {profileStatus.text}
                </div>
              )}

              <button
                type="submit"
                disabled={savingProfile || uploadingImg}
                className="av-btn-primary px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                {savingProfile ? "Enregistrement..." : "Enregistrer mon profil"}
              </button>
            </form>

            <div className="bg-[#072347] text-white rounded-3xl p-6 sm:p-7 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDE047]">
                Sécurité &amp; Base de données
              </span>
              <h3 className="font-display text-xl font-semibold">
                Session protégée &amp; Stockage Cloud
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Identifiant connecté : <strong className="text-white">{connectedEmail}</strong>.
                Session signée <code className="text-[#FDE047]">HttpOnly</code> + protection anti-CSRF + Row Level Security Supabase.
              </p>
              <div className="rounded-2xl bg-white/8 border border-white/15 p-4 text-xs text-slate-200 space-y-1.5">
                <p className="font-semibold text-[#FDE047]">
                  Espace de stockage gratuit (1 Go)
                </p>
                <p className="leading-relaxed">
                  Toutes vos affiches et photos sont hébergées sur Supabase Storage. Pensez à supprimer les très anciennes affiches inutilisées si vous approchez la limite d&apos;1 Go.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full py-3 rounded-full bg-white/12 border border-white/25 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Fermer ma session administrateur
              </button>
            </div>
          </div>
        )}
      </div>
      <AdminConfirmModal request={confirmModal} onClose={() => setConfirmModal(null)} />
    </section>
  );
}
