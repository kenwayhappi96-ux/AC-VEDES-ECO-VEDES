import type { Metadata } from "next";
import Link from "next/link";
import { AdminPublisherClient } from "@/components/admin-publisher-client";
import { AdminLoginClient } from "@/components/admin-login-client";
import { getAdminSession } from "@/lib/admin-auth";
import {
  fetchAdminProfile,
  fetchCrecheAndGreeting,
  fetchPublicPosts,
  fetchSiteSettings,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return (
      <div className="min-h-screen bg-[#FAFAF7]">
        <div className="bg-[#072347] text-white border-b border-[#FACC15]/25">
          <div className="av-tri-bar h-[2.5px] w-full" aria-hidden="true" />
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-acvedes.png"
                alt="Logo AC-VEDES"
                className="w-8 h-8 object-contain"
              />
              <span className="font-display text-base sm:text-lg font-bold">
                AC-<span className="text-[#FACC15]">VEDES</span>{" "}
                <span className="text-xs font-sans font-normal text-slate-300">· Admin</span>
              </span>
            </div>
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
            >
              ← Retour au site
            </Link>
          </div>
        </div>
        <AdminLoginClient />
      </div>
    );
  }

  const [posts, settings, profile, extras] = await Promise.all([
    fetchPublicPosts(),
    fetchSiteSettings(),
    fetchAdminProfile(),
    fetchCrecheAndGreeting(),
  ]);

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      <div className="av-tri-bar h-[3px] w-full" aria-hidden="true" />
      <AdminPublisherClient
        adminEmail={session.email}
        initialPosts={posts}
        initialSettings={settings}
        initialProfile={profile}
        initialGreeting={extras.greeting}
        initialCreche={extras.creche}
        initialJobs={extras.jobs}
        initialPartners={extras.partners}
        initialProjects={extras.projects}
        initialSante={extras.sante}
        dbConnected={isSupabaseConfigured()}
      />
    </div>
  );
}
