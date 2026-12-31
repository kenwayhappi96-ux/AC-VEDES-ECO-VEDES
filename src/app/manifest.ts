import type { MetadataRoute } from "next";
import { ORG } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${ORG.name} & ${ORG.ecoName} — Cameroun`,
    short_name: ORG.name,
    description: `${ORG.fullName}. Hygiène, assainissement (ECO VEDES), Ludothèque L.I.C, Santé La Persévérance, Sport et Crèche Le Ciel Bleu.`,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF7",
    theme_color: "#072347",
    lang: "fr",
    categories: ["nonprofit", "social", "education", "health"],
    icons: [
      {
        src: "/images/logo-acvedes.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
