import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BackToTopButton } from "@/components/back-to-top";
import { CookieBanner } from "@/components/cookie-banner";
import { LanguageProvider } from "@/lib/i18n";
import { ORG } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#072347",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AC-VEDES & ECO VEDES — Douala, Cameroun | Éducation, Santé, Hygiène & Solidarité",
    template: "%s | AC-VEDES",
  },
  description:
    "Association Camerounaise des Volontaires pour l'éducation, la Santé, la Promotion des droits des enfants et pour l'équilibre Social (depuis 2008). ECO VEDES (pré-collecte & tri des déchets), Ludothèque L.I.C, Centres de Santé La Persévérance, Centre sportif Logbessou et Crèche Le Ciel Bleu.",
  keywords: [
    "AC-VEDES",
    "ECO VEDES",
    "association Cameroun",
    "Douala",
    "Logbessou Sodikombo",
    "pré-collecte ordures Douala",
    "tri des déchets Cameroun",
    "nettoyage professionnel Douala",
    "ECO VEDES AFTER",
    "Ludothèque Itinérante Cameroun",
    "L.I.C JEUX",
    "Centre de Santé La Persévérance Olembé",
    "Ma'a Jérusalem Mbam-et-Kim",
    "Crèche-garderie Le Ciel Bleu",
  ],
  authors: [{ name: ORG.name, url: siteUrl }],
  creator: ORG.name,
  publisher: ORG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_CM",
    alternateLocale: ["en_CM"],
    url: siteUrl,
    siteName: "AC-VEDES & ECO VEDES",
    title: "AC-VEDES & ECO VEDES — Douala, Cameroun",
    description:
      "Depuis 2008 : ECO VEDES (500 ménages à Douala), Ludothèque L.I.C, Centres de Santé La Persévérance, Centre sportif Logbessou et Crèche Le Ciel Bleu.",
    images: [
      {
        url: "/images/hero-equipe-nettoyage.jpeg",
        width: 1200,
        height: 630,
        alt: "AC-VEDES & ECO VEDES — Équipe d'assainissement à Douala, Cameroun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AC-VEDES & ECO VEDES — Douala, Cameroun",
    description:
      "Association camerounaise de volontaires depuis 2008 : Hygiène & Assainissement ECO VEDES, L.I.C JEUX, Santé La Persévérance, Sport et Petite Enfance.",
    images: ["/images/hero-equipe-nettoyage.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo-acvedes.png",
    apple: "/images/logo-acvedes.png",
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: ORG.name,
  alternateName: ORG.ecoName,
  description: ORG.fullName,
  url: siteUrl,
  logo: `${siteUrl}/images/logo-acvedes.png`,
  foundingDate: ORG.foundedYear,
  email: ORG.email,
  telephone: ORG.whatsappDisplay,
  sameAs: [ORG.facebookUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Logbessou Sodikombo, Douala 5e",
    addressLocality: "Douala",
    addressCountry: "CM",
  },
  founder: {
    "@type": "Person",
    name: ORG.presidentName,
    jobTitle: ORG.presidentRole,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#072347] antialiased">
        <script
          type="application/ld+json"
          // Static JSON-LD built strictly from hardcoded ORG constants (no user input)
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <LanguageProvider>
          <SiteHeader />
          <main id="av-main" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
          <BackToTopButton />
          <CookieBanner />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
