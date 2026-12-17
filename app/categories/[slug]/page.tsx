import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/config/categories";
import { buildWhatsAppUrl } from "@/config/site";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getCategoryServiceJsonLd,
} from "@/config/seo";
import { PageHero, type HeroAnimationStyle } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock } from "@/components/ScrollAnimations";
import { JsonLd } from "@/components/JsonLd";

const CATEGORY_HERO_CONFIG: Record<
  string,
  { src: string; alt: string; animation: HeroAnimationStyle }
> = {
  "precast-moulds": {
    src: "/images/heroes/hero-precast-moulds.webp",
    alt: "Customised steel precast moulds in an industrial manufacturing bay",
    animation: "mask-reveal",
  },
  "precast-casting-tables": {
    src: "/images/heroes/hero-precast-casting-tables.webp",
    alt: "Heavy-duty steel precast casting tables inside a manufacturing facility",
    animation: "push-in",
  },
  "bridge-girder-moulds": {
    src: "/images/heroes/hero-bridge-girder-moulds.webp",
    alt: "Long steel bridge girder moulds inside a high-bay fabrication facility",
    animation: "pan-along",
  },
  "industrial-sheds": {
    src: "/images/heroes/hero-industrial-sheds.webp",
    alt: "Modern blue-and-white prefabricated industrial steel shed",
    animation: "perspective",
  },
  "ms-fabrication-works": {
    src: "/images/heroes/hero-ms-fabrication.webp",
    alt: "Mild steel structural fabrication and precision welding",
    animation: "spark-glow",
  },
};

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return createPageMetadata({
      title: "Category Not Found – MountainTop Fabricators",
      description: "Fabrication category not found.",
      path: "/categories",
    });
  }

  return createPageMetadata({
    title: category.seo.title,
    description: category.seo.description,
    path: category.href,
    ogImage: CATEGORY_HERO_CONFIG[category.slug]?.src || category.heroImage.src,
  });
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const relatedCategories = CATEGORIES.filter((c) => c.slug !== category.slug);
  const heroCfg = CATEGORY_HERO_CONFIG[category.slug];

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: category.title, path: category.href },
  ]);
  const serviceJsonLd = getCategoryServiceJsonLd(category);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={serviceJsonLd} />

      <PageHero
        eyebrow={category.title}
        title={category.heroTitle}
        subtitle={category.heroSubtitle}
        imageSrc={heroCfg?.src || category.heroImage.src}
        imageAlt={heroCfg?.alt || category.heroImage.alt}
        animationStyle={heroCfg?.animation || "zoom"}
        backHref="/categories"
        backLabel="All Categories"
      />

      {/* Introduction & Capabilities — White Section */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Overview
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                {category.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {category.intro}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/contact?category=${encodeURIComponent(category.title)}`}
                  className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                >
                  <span>Enquire About {category.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello MountainTop Fabricators, I would like to enquire about ${category.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-brand/35 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
                >
                  <MessageSquare className="h-4 w-4 text-brand" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </RevealBlock>

            <RevealBlock
              delay={0.1}
              className="lg:col-span-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1"
            >
              <div className="border border-line bg-surface p-7">
                <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  Fabrication Capabilities
                </h3>
                <ul className="space-y-3 text-sm text-ink-muted">
                  {category.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-line bg-brand-light/45 p-7">
                <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  General Applications
                </h3>
                <ul className="space-y-3 text-sm text-ink-muted">
                  {category.applications.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Relevant Product & Fabrication Photographs — Light Blue Section */}
      <section className="border-t border-line bg-brand-light/45 py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Fabrication Showcase
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-4xl">
                {category.title} Applications
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand hover:text-brand-deep"
            >
              <span>View Full Project Gallery</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </RevealBlock>

          <div
            className={`grid grid-cols-1 gap-8 ${
              category.images.length >= 3
                ? "md:grid-cols-2 lg:grid-cols-3"
                : "md:grid-cols-2"
            }`}
          >
            {category.images.map((img, i) => (
              <RevealBlock
                key={img.src}
                delay={i * 0.08}
                className="group overflow-hidden border border-line bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full bg-surface">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                {img.label && (
                  <div className="flex items-center justify-between border-t border-line px-5 py-4">
                    <span className="font-display text-base font-semibold tracking-tight text-brand-deep">
                      {img.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-brand opacity-70" />
                  </div>
                )}
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Related Categories Navigation */}
      <section className="border-t border-line bg-white py-16 text-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Other Fabrication Divisions
            </h2>
            <Link
              href="/categories"
              className="font-mono text-xs uppercase tracking-wider text-brand hover:underline"
            >
              View All Categories
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group flex items-center justify-between border border-line bg-surface p-5 transition-colors hover:border-brand hover:bg-brand-light/40"
              >
                <span className="font-display text-lg font-semibold text-brand-deep group-hover:text-brand transition-colors">
                  {rel.title}
                </span>
                <ArrowUpRight className="h-4 w-4 text-brand" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
