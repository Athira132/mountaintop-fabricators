import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/config/categories";
import { GALLERY_PHOTOS } from "@/config/gallery";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const galleryImages = GALLERY_PHOTOS.map((p) => `${SITE_URL}${p.src}`);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/images/heroes/hero-home.webp`],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/heroes/hero-about.webp`],
    },
    {
      url: `${SITE_URL}/categories`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/heroes/hero-categories.webp`],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      images: galleryImages,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/images/heroes/hero-contact.webp`],
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}${cat.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
    images: cat.images.map((img) => `${SITE_URL}${img.src}`),
  }));

  return [...staticRoutes, ...categoryRoutes];
}
