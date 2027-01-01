import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { INITIAL_NEWS, NewsCategory, NewsPost, ORG } from "./data";
import {
  CrecheConfig,
  DEFAULT_CRECHE_CONFIG,
  DEFAULT_GREETING_CONFIG,
  DEFAULT_JOBS_CONFIG,
  DEFAULT_PARTNERS_CONFIG,
  DEFAULT_PROJECTS_CONFIG,
  DEFAULT_SANTE_CONFIG,
  GreetingConfig,
  JobOffer,
  PartnerItem,
  ProjectItem,
  SanteConfig,
} from "./extras-types";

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
  phone: ORG.whatsappDisplay,
  avatar: "/images/logo-acvedes.png",
  bio: "Administration officielle du site web AC-VEDES & ECO VEDES — Douala, Cameroun.",
};

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

/**
 * Server-only Supabase admin client using service_role key (never exposed to browser).
 * All mutations pass through authenticated BFF API routes with HttpOnly session + CSRF checks.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabasePublic(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

interface PostRow {
  id: string;
  title: string;
  category: NewsCategory;
  published_date: string;
  excerpt: string;
  content: string;
  image_url: string;
  featured: boolean;
  display_order?: number;
}

export function mapPostRow(row: PostRow): NewsPost {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    date: row.published_date,
    excerpt: row.excerpt,
    content: row.content,
    image: row.image_url,
    featured: row.featured,
  };
}

export async function fetchPublicPosts(): Promise<NewsPost[]> {
  const sb = getSupabasePublic();
  if (!sb) return INITIAL_NEWS;
  try {
    const { data, error } = await sb
      .from("posts")
      .select("id, title, category, published_date, excerpt, content, image_url, featured, display_order")
      .order("display_order", { ascending: true })
      .order("featured", { ascending: false })
      .order("published_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return INITIAL_NEWS;
    }
    return (data as PostRow[]).map(mapPostRow);
  } catch {
    return INITIAL_NEWS;
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const sb = getSupabasePublic();
  if (!sb) return DEFAULT_SITE_SETTINGS;
  try {
    const { data, error } = await sb
      .from("site_settings")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_SETTINGS;
    return {
      presidentName: data.president_name ?? DEFAULT_SITE_SETTINGS.presidentName,
      presidentRole: data.president_role ?? DEFAULT_SITE_SETTINGS.presidentRole,
      phoneEco: data.phone_eco ?? DEFAULT_SITE_SETTINGS.phoneEco,
      phonePresident: data.phone_president ?? DEFAULT_SITE_SETTINGS.phonePresident,
      email: data.email ?? DEFAULT_SITE_SETTINGS.email,
      merchantCode: data.merchant_code ?? DEFAULT_SITE_SETTINGS.merchantCode,
      slogan: data.slogan ?? DEFAULT_SITE_SETTINGS.slogan,
      householdsTotal: data.households_total ?? DEFAULT_SITE_SETTINGS.householdsTotal,
      householdsPaying: data.households_paying ?? DEFAULT_SITE_SETTINGS.householdsPaying,
      agentsCount: data.agents_count ?? DEFAULT_SITE_SETTINGS.agentsCount,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

/**
 * Deletes an uploaded image from the Supabase 'media' bucket if the URL belongs to it.
 * Keeps the 1 GB free storage tier clean when an admin replaces or deletes an image.
 */
export async function deleteSupabaseMediaByUrl(
  sb: SupabaseClient,
  url: string | null | undefined
): Promise<void> {
  if (!url) return;
  const marker = "/storage/v1/object/public/media/";
  const idx = url.indexOf(marker);
  if (idx === -1) return;
  const objectPath = decodeURIComponent(url.slice(idx + marker.length).split("?")[0]);
  if (!objectPath || !objectPath.startsWith("uploads/")) return;
  await sb.storage.from("media").remove([objectPath]);
}

export async function fetchCrecheAndGreeting(): Promise<{
  greeting: GreetingConfig;
  creche: CrecheConfig;
  jobs: JobOffer[];
  partners: PartnerItem[];
  projects: ProjectItem[];
  sante: SanteConfig;
}> {
  const sb = getSupabasePublic();
  if (!sb) {
    return {
      greeting: DEFAULT_GREETING_CONFIG,
      creche: DEFAULT_CRECHE_CONFIG,
      jobs: DEFAULT_JOBS_CONFIG,
      partners: DEFAULT_PARTNERS_CONFIG,
      projects: DEFAULT_PROJECTS_CONFIG,
      sante: DEFAULT_SANTE_CONFIG,
    };
  }
  try {
    const { data, error } = await sb
      .from("site_settings")
      .select("greeting_config, creche_config, jobs_config, partners_config, projects_config, sante_config")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data) {
      return {
        greeting: DEFAULT_GREETING_CONFIG,
        creche: DEFAULT_CRECHE_CONFIG,
        jobs: DEFAULT_JOBS_CONFIG,
        partners: DEFAULT_PARTNERS_CONFIG,
        projects: DEFAULT_PROJECTS_CONFIG,
        sante: DEFAULT_SANTE_CONFIG,
      };
    }

    const greeting =
      data.greeting_config && typeof data.greeting_config === "object"
        ? { ...DEFAULT_GREETING_CONFIG, ...(data.greeting_config as Partial<GreetingConfig>) }
        : DEFAULT_GREETING_CONFIG;

    const creche =
      data.creche_config && typeof data.creche_config === "object"
        ? { ...DEFAULT_CRECHE_CONFIG, ...(data.creche_config as Partial<CrecheConfig>) }
        : DEFAULT_CRECHE_CONFIG;

    const jobs =
      Array.isArray(data.jobs_config) && data.jobs_config.length > 0
        ? (data.jobs_config as JobOffer[])
        : DEFAULT_JOBS_CONFIG;

    const partners =
      Array.isArray(data.partners_config) && data.partners_config.length > 0
        ? (data.partners_config as PartnerItem[])
        : DEFAULT_PARTNERS_CONFIG;

    const projects =
      Array.isArray(data.projects_config) && data.projects_config.length > 0
        ? (data.projects_config as ProjectItem[])
        : DEFAULT_PROJECTS_CONFIG;

    const sante =
      data.sante_config && typeof data.sante_config === "object"
        ? { ...DEFAULT_SANTE_CONFIG, ...(data.sante_config as Partial<SanteConfig>) }
        : DEFAULT_SANTE_CONFIG;

    return { greeting, creche, jobs, partners, projects, sante };
  } catch {
    return {
      greeting: DEFAULT_GREETING_CONFIG,
      creche: DEFAULT_CRECHE_CONFIG,
      jobs: DEFAULT_JOBS_CONFIG,
      partners: DEFAULT_PARTNERS_CONFIG,
      projects: DEFAULT_PROJECTS_CONFIG,
      sante: DEFAULT_SANTE_CONFIG,
    };
  }
}

export async function fetchAdminProfile(): Promise<AdminProfile> {
  const sb = getSupabaseAdmin();
  if (!sb) return DEFAULT_ADMIN_PROFILE;
  try {
    const { data, error } = await sb
      .from("admin_profile")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data) return DEFAULT_ADMIN_PROFILE;
    return {
      fullName: data.full_name ?? DEFAULT_ADMIN_PROFILE.fullName,
      role: data.role ?? DEFAULT_ADMIN_PROFILE.role,
      email: data.email ?? DEFAULT_ADMIN_PROFILE.email,
      phone: data.phone ?? DEFAULT_ADMIN_PROFILE.phone,
      avatar: data.avatar_url ?? DEFAULT_ADMIN_PROFILE.avatar,
      bio: data.bio ?? DEFAULT_ADMIN_PROFILE.bio,
    };
  } catch {
    return DEFAULT_ADMIN_PROFILE;
  }
}
