import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/config/categories";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["", "/about", "/categories", "/gallery", "/contact"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const categoryRoutes = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}${cat.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes];
}
