"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ProjectItem, ProjectStatus } from "@/lib/extras-types";
import { ORG, buildWhatsAppUrl } from "@/lib/data";

function ProjectCategoryIcon({ category }: { category: string }) {
  const lower = category.toLowerCase();
  if (lower.includes("eau") || lower.includes("forage")) {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    );
  }
  if (lower.includes("sport")) {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    );
  }
  if (lower.includes("sant")) {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M2 12h20" />
      </svg>
    );
  }
  if (lower.includes("enfance") || lower.includes("crèche")) {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M6 20v-2a6 6 0 0 1 12 0v2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7l3-7z" />
    </svg>
  );
}

export function ProjectsPageClient({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");

  const fundingCount = useMemo(
    () => projects.filter((p) => p.status === "funding").length,
    [projects]
  );
  const ongoingCount = useMemo(
    () => projects.filter((p) => p.status === "ongoing").length,
    [projects]
  );

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.status === filter),
    [projects, filter]
  );

  return (
    <div className="space-y-10">
      {/* Filtres */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            filter === "all"
              ? "bg-[#072347] text-[#FDE047] shadow-sm"
              : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC]"
          }`}
        >
          Tous les projets ({projects.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("funding")}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            filter === "funding"
              ? "bg-[#EAB308] text-[#072347] shadow-sm"
              : "bg-white text-slate-700 border border-[#EAB308]/40 hover:bg-[#FEFCE8]"
          }`}
        >
          À la recherche de financement ({fundingCount})
        </button>
        <button
          type="button"
          onClick={() => setFilter("ongoing")}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            filter === "ongoing"
              ? "bg-[#16A34A] text-white shadow-sm"
              : "bg-white text-slate-700 border border-[#16A34A]/35 hover:bg-[#DCFCE7]/50"
          }`}
        >
          Projets en cours ({ongoingCount})
        </button>
      </div>

      {/* Grille des projets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {visibleProjects.map((project) => {
          const isFunding = project.status === "funding";
          const waHref = buildWhatsAppUrl(
            `Bonjour AC-VEDES, je souhaite soutenir ou financer le projet : « ${project.title} ». Pouvez-vous m'envoyer le dossier ou les modalités ?`
          );
          const mailHref = `mailto:${ORG.email}?subject=${encodeURIComponent(
            `Soutien / Financement — ${project.title}`
          )}&body=${encodeURIComponent(
            `Bonjour Mr ${ORG.presidentName},\n\nJe souhaite obtenir plus d'informations pour soutenir ou financer le projet « ${project.title} » (${project.location}).\n\nCordialement,`
          )}`;

          return (
            <article
              key={project.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              {/* Visuel : photo si présente, sinon bandeau illustré propre aux couleurs AC-VEDES */}
              {project.image ? (
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072347]/65 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-xs ${
                      isFunding
                        ? "bg-[#FACC15] text-[#072347]"
                        : "bg-[#16A34A] text-white"
                    }`}
                  >
                    {isFunding ? "Recherche de financement" : "Projet en cours"}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-semibold text-white/95">
                    {project.category} · {project.location}
                  </span>
                </div>
              ) : (
                <div
                  className={`relative px-6 py-7 text-white overflow-hidden ${
                    isFunding
                      ? "bg-gradient-to-br from-[#072347] via-[#0B3569] to-[#0077CC]"
                      : "bg-gradient-to-br from-[#14532D] via-[#15803D] to-[#16A34A]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          isFunding
                            ? "bg-[#FACC15] text-[#072347]"
                            : "bg-white/20 text-white"
                        }`}
                      >
                        {isFunding ? "Recherche de financement" : "Projet en cours"}
                      </span>
                      <p className="text-xs font-medium text-white/85">
                        {project.category} · {project.location}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-white/12 border border-white/20 flex items-center justify-center text-[#FDE047] shrink-0">
                      <ProjectCategoryIcon category={project.category} />
                    </div>
                  </div>
                </div>
              )}

              {/* Contenu */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#072347] leading-snug">
                  {project.title}
                </h2>

                {project.budget && (
                  <p className="mt-2 inline-flex items-center self-start px-3 py-1 rounded-full bg-[#FEF9C3] border border-[#EAB308]/40 text-xs font-bold text-[#072347]">
                    Budget estimé : {project.budget}
                  </p>
                )}

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {project.summary}
                </p>

                {project.needs.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-slate-100 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      {isFunding ? "Besoins identifiés" : "Actions réalisées & en cours"}
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {project.needs.map((need, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <svg
                            viewBox="0 0 24 24"
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFunding ? "text-[#0077CC]" : "text-[#16A34A]"
                            }`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m5 12 5 5L20 7" />
                          </svg>
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="av-btn-primary px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold"
                  >
                    {isFunding ? "Financer / Soutenir →" : "Soutenir ce projet →"}
                  </a>
                  <a
                    href={mailHref}
                    className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#072347] border border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    Demander le dossier (E-mail)
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bandeau Bailleurs & Transparence */}
      <div className="rounded-3xl bg-[#072347] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
            Partenaires, Bailleurs &amp; Bienfaiteurs
          </span>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold">
            Vous souhaitez co-financer un projet d&apos;AC-VEDES ?
          </h3>
          <p className="mt-2 text-sm text-slate-200/85 leading-relaxed">
            Chaque projet dispose d&apos;un suivi transparent auprès de nos partenaires et bienfaiteurs. Contactez directement le Président exécutif ({ORG.presidentName}) ou contribuez via Mobile Money (Code Marchand <strong className="text-[#FDE047]">{ORG.merchantCode}</strong>).
          </p>
        </div>
        <Link
          href="/soutenir"
          className="av-btn-primary px-7 py-3.5 rounded-full text-sm font-semibold shrink-0"
        >
          Voir comment contribuer →
        </Link>
      </div>
    </div>
  );
}
