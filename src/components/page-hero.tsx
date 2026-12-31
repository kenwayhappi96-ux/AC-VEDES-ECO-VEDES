import Link from "next/link";

export function PageHero({
  kicker,
  title,
  subtitle,
  breadcrumb,
}: {
  kicker?: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative pt-36 pb-20 sm:pt-40 sm:pb-24 text-center text-white bg-gradient-to-br from-[#072347] via-[#0B3569] to-[#0E4A7D] overflow-hidden isolate">
      <div className="av-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 -bottom-40 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.22)_0%,transparent_65%)] blur-xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.24)_0%,transparent_65%)] blur-xl -z-10"
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <nav aria-label="Fil d'Ariane" className="mb-6">
          <ol className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 border border-white/15 text-xs text-slate-200/85">
            <li>
              <Link href="/" className="hover:text-[#FDE047] transition-colors">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-45">
              /
            </li>
            <li className="text-[#FDE047] font-semibold" aria-current="page">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        {kicker && (
          <div className="mb-4 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FACC15]/12 border border-[#FACC15]/35 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDE047]">
            <span className="relative w-2 h-2 rounded-full bg-[#FACC15] text-[#FACC15] av-ping-dot" />
            {kicker}
          </div>
        )}

        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-slate-200/85">
          {subtitle}
        </p>
      </div>
      <div className="av-tri-bar absolute bottom-0 left-0 right-0 h-1.5" aria-hidden="true" />
    </section>
  );
}
