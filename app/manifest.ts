import type { MetadataRoute } from "next";
import { siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: "Encontre barbearias e agende seu horário online.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#141518",
    theme_color: "#141518",
    icons: [
      { src: "/icones/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icones/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icones/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
