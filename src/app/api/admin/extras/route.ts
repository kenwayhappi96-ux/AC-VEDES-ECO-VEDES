import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import {
  deleteSupabaseMediaByUrl,
  fetchCrecheAndGreeting,
  getSupabaseAdmin,
} from "@/lib/supabase-server";
import type {
  CrecheConfig,
  GreetingConfig,
  JobOffer,
  PartnerItem,
  ProjectItem,
  SanteConfig,
} from "@/lib/extras-types";

export async function PUT(req: Request) {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  if (!(await validateCsrfRequest(req))) {
    return NextResponse.json({ error: "Jeton CSRF invalide." }, { status: 403, headers: noStore });
  }

  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503, headers: noStore });
  }

  let body: {
    greeting?: GreetingConfig;
    creche?: CrecheConfig;
    jobs?: JobOffer[];
    partners?: PartnerItem[];
    projects?: ProjectItem[];
    sante?: SanteConfig;
  };
  try {
    body = (await req.json()) as {
      greeting?: GreetingConfig;
      creche?: CrecheConfig;
      jobs?: JobOffer[];
      partners?: PartnerItem[];
      projects?: ProjectItem[];
      sante?: SanteConfig;
    };
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400, headers: noStore });
  }

  const existing = await fetchCrecheAndGreeting();
  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (body.greeting) {
    updatePayload.greeting_config = body.greeting;
  }
  if (body.creche) {
    updatePayload.creche_config = body.creche;
  }
  if (Array.isArray(body.jobs)) {
    updatePayload.jobs_config = body.jobs;
  }
  if (Array.isArray(body.partners)) {
    updatePayload.partners_config = body.partners;
  }
  if (Array.isArray(body.projects)) {
    updatePayload.projects_config = body.projects;
  }
  if (body.sante) {
    updatePayload.sante_config = body.sante;
  }

  const { error } = await sb
    .from("site_settings")
    .update(updatePayload)
    .eq("id", "main");

  if (error) {
    return NextResponse.json(
      { error: "Impossible d'enregistrer la configuration." },
      { status: 500, headers: noStore }
    );
  }

  // Clean up any removed Supabase Storage gallery photos from Crèche
  if (body.creche) {
    const newUrls = new Set(body.creche.gallery.map((g) => g.src));
    for (const oldItem of existing.creche.gallery) {
      if (!newUrls.has(oldItem.src)) {
        await deleteSupabaseMediaByUrl(sb, oldItem.src);
      }
    }
  }

  // Clean up any removed Supabase Storage images from Jobs / Formations
  if (Array.isArray(body.jobs)) {
    const newJobUrls = new Set(body.jobs.map((j) => j.image));
    for (const oldJob of existing.jobs) {
      if (!newJobUrls.has(oldJob.image)) {
        await deleteSupabaseMediaByUrl(sb, oldJob.image);
      }
    }
  }

  // Clean up any removed Supabase Storage logos from Partners
  if (Array.isArray(body.partners)) {
    const newPartnerUrls = new Set(body.partners.map((p) => p.logo).filter(Boolean));
    for (const oldPartner of existing.partners) {
      if (oldPartner.logo && !newPartnerUrls.has(oldPartner.logo)) {
        await deleteSupabaseMediaByUrl(sb, oldPartner.logo);
      }
    }
  }

  // Clean up any removed Supabase Storage images from Projects
  if (Array.isArray(body.projects)) {
    const newProjectUrls = new Set(body.projects.map((p) => p.image).filter(Boolean));
    for (const oldProject of existing.projects) {
      if (oldProject.image && !newProjectUrls.has(oldProject.image)) {
        await deleteSupabaseMediaByUrl(sb, oldProject.image);
      }
    }
  }

  // Clean up any removed Supabase Storage gallery photos from Santé
  if (body.sante) {
    const newSanteUrls = new Set(body.sante.gallery.map((g) => g.src));
    for (const oldItem of existing.sante.gallery) {
      if (!newSanteUrls.has(oldItem.src)) {
        await deleteSupabaseMediaByUrl(sb, oldItem.src);
      }
    }
  }

  const updated = await fetchCrecheAndGreeting();
  return NextResponse.json(updated, { headers: noStore });
}
