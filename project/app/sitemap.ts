import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_CONFIG } from "@/src/data/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/llms.txt`,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
