import type { Metadata } from "next";
import { COMPANY_INFO, SITE_URL } from "./site";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/gallery/hero-precast-peb.webp",
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle =
    path === "/" ? title : `${title} | ${COMPANY_INFO.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "MountainTop Fabricators",
      "Fabricators in Hosur",
      "Industrial fabrication in Hosur",
      "Steel fabrication in Tamil Nadu",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: COMPANY_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${ogImage}`,
          width: 1600,
          height: 1200,
          alt: `${COMPANY_INFO.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}${ogImage}`],
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}${COMPANY_INFO.logo.src}`,
    image: `${SITE_URL}/images/gallery/hero-precast-peb.webp`,
    email: COMPANY_INFO.email.display,
    telephone: COMPANY_INFO.phones.map((p) => p.display),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 2, New SIDCO Industrial Estate",
      addressLocality: "Hosur",
      addressRegion: "Tamil Nadu",
      postalCode: "635109",
      addressCountry: "IN",
    },
    sameAs: [COMPANY_INFO.social.facebook],
    description:
      "Industrial fabrication and precast mould manufacturing company in Hosur, Tamil Nadu, offering customised precast moulds, precast casting tables, bridge girder moulds, industrial sheds, and MS fabrication works.",
  };
}
