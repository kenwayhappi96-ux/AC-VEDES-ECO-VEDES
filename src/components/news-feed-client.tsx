"use client";

import { useMemo, useState } from "react";
import {
  NewsCategory,
  NewsPost,
  buildWhatsAppUrl,
  formatDateFr,
} from "@/lib/data";
import { useManagedPosts } from "@/lib/admin-store";

const CATEGORIES: Array<"Tous" | NewsCategory> = [
  "Tous",
  "ECO VEDES",
  "L.I.C JEUX",
  "Santé La Persévérance",
  "Sport & Loisirs",
  "Crèche Le Ciel Bleu",
  "Communauté",
];

export function NewsFeedClient() {
  const allPosts = useManagedPosts();
  const [category, setCategory] = useState<"Tous" | NewsCategory>("Tous");
  const [selected, setSelected] = useState<NewsPost | null>(null);

  const filtered = useMemo(
    () =>
      category === "Tous"
        ? allPosts
        : allPosts.filter((p) => p.category === category),
    [allPosts, category]
  );

  return (
    <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAFAF7]">
      <div className="max-w-[1200px] mx-auto">
        {/* Barre filtres */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#072347] text-[#FDE047] shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#0077CC] hover:text-[#072347]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-slate-500">
            {filtered.length} publication{filtered.length > 1 ? "s" : ""}
          </p>
        </div>

        {/* Grille des publications */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
            <p className="text-slate-600">
              Aucune publication dans la catégorie <strong>{category}</strong> pour le moment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:-translate-y-1.5 hover:shadow-lg transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelected(post)}
                  aria-label={`Voir l'affiche en grand : ${post.title}`}
                  className="relative h-60 w-full bg-slate-100 overflow-hidden text-left cursor-pointer"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#072347]/90 text-[#FDE047] text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs">
                    {post.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/92 text-[#072347] text-[11px] font-semibold shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    Voir l'affiche
                  </span>
                </button>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-slate-500">
                    {formatDateFr(post.date)}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#072347] leading-snug">
                    <button
                      type="button"
                      onClick={() => setSelected(post)}
                      className="text-left hover:text-[#0077CC] transition-colors cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelected(post)}
                      className="text-sm font-semibold text-[#0077CC] hover:text-[#072347] transition-colors cursor-pointer"
                    >
                      Lire en entier →
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Découvrez cette publication d'AC-VEDES : "${post.title}"`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-500 hover:text-[#16A34A]"
                    >
                      Partager
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal de lecture complète */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#04142b]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#072347]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[70vh] object-contain bg-[#072347]"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#072347] flex items-center justify-center shadow-md hover:bg-[#FACC15] transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#0077CC]">
                <span>{selected.category}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 font-normal normal-case">
                  {formatDateFr(selected.date)}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#072347]">
                {selected.title}
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed whitespace-pre-line">
                {selected.content}
              </p>
              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Bonjour AC-VEDES, je vous écris suite à votre publication : "${selected.title}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="av-btn-primary px-6 py-3 rounded-full text-sm font-semibold"
                >
                  Réagir sur WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
