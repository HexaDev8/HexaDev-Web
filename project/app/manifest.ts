import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/src/data/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.legalName,
    short_name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.heroSummary,
    start_url: "/",
    display: "standalone",
    background_color: "#0F1C20",
    theme_color: "#00A859",
    icons: [
      {
        src: "/images/hexadev-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
