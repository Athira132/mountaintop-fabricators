import type { Metadata } from "next";
import { COMPANY_INFO, SITE_URL } from "./site";
import { CATEGORIES, type CategoryItem } from "./categories";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/heroes/hero-home.webp",
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: COMPANY_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${ogImage}`,
          alt: `${COMPANY_INFO.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${ogImage}`],
    },
  };
}

export function getSiteGraphJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  const localBusinessId = `${SITE_URL}/#localbusiness`;
  const websiteId = `${SITE_URL}/#website`;

  const areaServed = COMPANY_INFO.serviceAreas.map((name) => ({
    "@type": "Place",
    name,
  }));

  const address = {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 2, New SIDCO Industrial Estate",
    addressLocality: "Hosur",
    addressRegion: "Tamil Nadu",
    postalCode: "635109",
    addressCountry: "IN",
  };

  const servicesCatalog = {
    "@type": "OfferCatalog",
    name: "Industrial Fabrication & Precast Mould Services",
    itemListElement: CATEGORIES.map((cat) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: cat.title,
        description: cat.summary,
        url: `${SITE_URL}${cat.href}`,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: COMPANY_INFO.name,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${COMPANY_INFO.logo.src}`,
          width: COMPANY_INFO.logo.width,
          height: COMPANY_INFO.logo.height,
        },
        email: COMPANY_INFO.email.display,
        telephone: COMPANY_INFO.phones.map((p) => p.display),
        address,
        sameAs: [COMPANY_INFO.social.facebook],
      },
      {
        "@type": "LocalBusiness",
        "@id": localBusinessId,
        name: COMPANY_INFO.name,
        url: SITE_URL,
        image: `${SITE_URL}/images/heroes/hero-home.webp`,
        logo: `${SITE_URL}${COMPANY_INFO.logo.src}`,
        email: COMPANY_INFO.email.display,
        telephone: COMPANY_INFO.phones.map((p) => p.display),
        address,
        areaServed,
        parentOrganization: { "@id": orgId },
        sameAs: [COMPANY_INFO.social.facebook],
        hasOfferCatalog: servicesCatalog,
        description:
          "MountainTop Fabricators in Hosur, Tamil Nadu specialises in customised precast moulds, precast casting tables, bridge girder moulds, industrial sheds, and MS fabrication works.",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: COMPANY_INFO.name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getCategoryServiceJsonLd(category: CategoryItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: category.title,
    serviceType: category.title,
    description: category.seo.description,
    url: `${SITE_URL}${category.href}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: COMPANY_INFO.serviceAreas.map((name) => ({
      "@type": "Place",
      name,
    })),
  };
}
