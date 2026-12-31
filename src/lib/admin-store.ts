"use client";

import { useSyncExternalStore } from "react";
import { INITIAL_NEWS, NewsPost, ORG } from "./data";

const POSTS_KEY = "acvedes_managed_posts_v3";
const SETTINGS_KEY = "acvedes_site_settings_v1";
const PROFILE_KEY = "acvedes_admin_profile_v1";

export interface SiteSettings {
  presidentName: string;
  presidentRole: string;
  phoneEco: string;
  phonePresident: string;
  email: string;
  merchantCode: string;
  slogan: string;
  householdsTotal: string;
  householdsPaying: string;
  agentsCount: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  presidentName: ORG.presidentName,
  presidentRole: ORG.presidentRole,
  phoneEco: ORG.phoneEco,
  phonePresident: `${ORG.phonePresident1} / ${ORG.phonePresident2}`,
  email: ORG.email,
  merchantCode: ORG.merchantCode,
  slogan: ORG.slogan,
  householdsTotal: "500 ménages",
  householdsPaying: "350 ménages",
  agentsCount: "6 agents",
};

export interface AdminProfile {
  fullName: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
}

export const DEFAULT_ADMIN_PROFILE: AdminProfile = {
  fullName: ORG.presidentName,
  role: ORG.presidentRole,
  email: ORG.email,
  phone: ORG.phonePresident1,
  avatar: "/images/logo-acvedes.png",
  bio: "Administration officielle du site web AC-VEDES & ECO VEDES — Douala, Cameroun.",
};

function createLocalStore<T>(storageKey: string, fallback: T) {
  let cachedRaw: string | null = null;
  let cachedVal: T = fallback;
  const listeners = new Set<() => void>();

  function notify() {
    listeners.forEach((fn) => fn());
  }

  function subscribe(callback: () => void) {
    listeners.add(callback);
    if (typeof window !== "undefined") {
      const onStorage = (e: StorageEvent) => {
        if (e.key === storageKey) callback();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(callback);
        window.removeEventListener("storage", onStorage);
      };
    }
    return () => {
      listeners.delete(callback);
    };
  }

  function getSnapshot(): T {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === cachedRaw) return cachedVal;
      cachedRaw = raw;
      if (!raw) {
        cachedVal = fallback;
        return cachedVal;
      }
      cachedVal = JSON.parse(raw) as T;
      return cachedVal;
    } catch {
      return fallback;
    }
  }

  function getServerSnapshot(): T {
    return fallback;
  }

  function save(next: T) {
    if (typeof window === "undefined") return;
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(storageKey, serialized);
    cachedRaw = serialized;
    cachedVal = next;
    notify();
  }

  function reset() {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(storageKey);
    cachedRaw = null;
    cachedVal = fallback;
    notify();
  }

  return { subscribe, getSnapshot, getServerSnapshot, save, reset };
}

const postsStore = createLocalStore<NewsPost[]>(POSTS_KEY, INITIAL_NEWS);
const settingsStore = createLocalStore<SiteSettings>(SETTINGS_KEY, DEFAULT_SITE_SETTINGS);
const profileStore = createLocalStore<AdminProfile>(PROFILE_KEY, DEFAULT_ADMIN_PROFILE);

export function useManagedPosts(): NewsPost[] {
  return useSyncExternalStore(
    postsStore.subscribe,
    postsStore.getSnapshot,
    postsStore.getServerSnapshot
  );
}

export function saveManagedPosts(next: NewsPost[]): void {
  postsStore.save(next);
}

export function resetManagedPosts(): void {
  postsStore.reset();
}

export function useSiteSettings(): SiteSettings {
  return useSyncExternalStore(
    settingsStore.subscribe,
    settingsStore.getSnapshot,
    settingsStore.getServerSnapshot
  );
}

export function saveSiteSettings(next: SiteSettings): void {
  settingsStore.save(next);
}

export function resetSiteSettings(): void {
  settingsStore.reset();
}

export function useAdminProfile(): AdminProfile {
  return useSyncExternalStore(
    profileStore.subscribe,
    profileStore.getSnapshot,
    profileStore.getServerSnapshot
  );
}

export function saveAdminProfile(next: AdminProfile): void {
  profileStore.save(next);
}
