"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

async function ensureCsrfToken(forceRefresh = false): Promise<string | null> {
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

export function AdminLoginClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void ensureCsrfToken(false);
  }, []);

  async function submitLogin(token: string | null) {
    return fetch("/api/admin/login", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { "x-csrf-token": token } : {}),
      },
      body: JSON.stringify({ email: email.trim(), password }),
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      let token = await ensureCsrfToken(false);
      let res = await submitLogin(token);

      // If CSRF cookie was stale/expired, refresh once and retry automatically
      if (res.status === 403) {
        token = await ensureCsrfToken(true);
        res = await submitLogin(token);
      }

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Connexion refusée. Vérifiez vos identifiants.");
        setLoading(false);
        return;
      }

      window.location.reload();
    } catch {
      setError("Erreur réseau. Veuillez réessayer.");
      setLoading(false);
    }
  }

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 bg-[#FAFAF7]">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-[0_24px_50px_-18px_rgba(7,35,71,0.16)]">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/images/logo-acvedes.png"
              alt="Logo AC-VEDES"
              className="w-12 h-12 object-contain"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077CC]">
                Accès réservé
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#072347] leading-tight">
                Connexion Administrateur
              </h2>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Cet espace est strictement réservé à l'équipe d'administration d'AC-VEDES pour gérer et publier les actualités officielles.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#072347] mb-1.5"
              >
                Adresse e-mail administrateur
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="acvedes@gmail.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-[#0077CC]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#072347] mb-1.5"
              >
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 text-sm focus:outline-none focus:border-[#0077CC]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-[#072347] cursor-pointer"
                >
                  {showPassword ? "Masquer" : "Voir"}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="av-btn-primary w-full py-3.5 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {loading ? "Vérification en cours..." : "Se connecter à l'espace Admin"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <Link href="/actualites" className="hover:text-[#0077CC] font-medium">
              ← Retour aux actualités
            </Link>
            <span>Session sécurisée HttpOnly</span>
          </div>
        </div>
      </div>
    </section>
  );
}
