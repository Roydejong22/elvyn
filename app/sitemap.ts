import type { MetadataRoute } from "next";
import { artikelen } from "@/lib/blog";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const nieuwste = artikelen.reduce((d, a) => (a.bijgewerkt > d ? a.bijgewerkt : d), "2026-12-02");
  return [
    { url: abs("/"), lastModified: nieuwste, changeFrequency: "weekly", priority: 1 },
    { url: abs("/blog"), lastModified: nieuwste, changeFrequency: "weekly", priority: 0.8 },
    ...artikelen.map((a) => ({
      url: abs(`/blog/${a.slug}`),
      lastModified: a.bijgewerkt,
      changeFrequency: "monthly" as const,
      priority: a.pijler ? 0.8 : 0.6,
    })),
    { url: abs("/algemene-voorwaarden"), changeFrequency: "yearly", priority: 0.2 },
    { url: abs("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
