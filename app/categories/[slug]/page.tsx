import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/config/categories";
import { buildWhatsAppUrl } from "@/config/site";
import { createPageMetadata } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock, BlueprintRule } from "@/components/ScrollAnimations";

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
      title: "Category Not Found",
      description: "Fabrication category not found.",
      path: "/categories",
    });
  }

  return createPageMetadata({
    title: category.seo.title,
    description: category.seo.description,
    path: category.href,
    keywords: category.seo.keywords,
    ogImage: category.heroImage.src,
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

  return (
    <>
      <PageHero
        eyebrow={`Division ${category.number} · ${category.title}`}
        title={category.heroTitle}
        subtitle={category.heroSubtitle}
        imageSrc={category.heroImage.src}
        imageAlt={category.heroImage.alt}
        backHref="/categories"
        backLabel="All Categories"
      />

      {/* Introduction & Capabilities — Light Section */}
      <section className="bg-offwhite py-20 text-graphite sm:py-28 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>Overview</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-graphite sm:text-5xl leading-[0.98]">
                {category.title}
              </h2>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-steel sm:text-lg">
                {category.intro}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/contact?category=${encodeURIComponent(category.title)}`}
                  className="inline-flex items-center gap-2.5 bg-graphite px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-accent hover:text-graphite"
                >
                  <span>Enquire About {category.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello MountainTop Fabricators, I would like to enquire about ${category.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-graphite/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-graphite transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageSquare className="h-4 w-4 text-accent" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </RevealBlock>

            <RevealBlock
              delay={0.1}
              className="lg:col-span-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1"
            >
              <div className="border border-graphite/15 bg-white p-7 shadow-sm">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Fabrication Capabilities
                </h3>
                <ul className="space-y-3 text-sm text-steel">
                  {category.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-graphite/15 bg-white p-7 shadow-sm">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  General Applications
                </h3>
                <ul className="space-y-3 text-sm text-steel">
                  {category.applications.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-graphite" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Relevant Product & Fabrication Photographs — Dark Section */}
      <section className="bg-graphite py-20 text-offwhite sm:py-28 bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-12 space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              <span>Fabrication Showcase</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-offwhite sm:text-4xl">
              {category.title} Applications
            </h2>
          </RevealBlock>

          <div
            className={`grid grid-cols-1 gap-8 ${
              category.images.length >= 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2"
            }`}
          >
            {category.images.map((img, i) => (
              <RevealBlock
                key={img.src}
                delay={i * 0.08}
                className="group overflow-hidden border border-silver/15 bg-charcoal"
              >
                <div className="relative aspect-[4/3] w-full bg-graphite">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                {img.label && (
                  <div className="flex items-center justify-between border-t border-silver/15 px-5 py-4">
                    <span className="font-display text-base font-semibold uppercase tracking-wide text-offwhite">
                      {img.label}
                    </span>
                    <span className="font-mono text-xs text-accent">
                      0{i + 1}
                    </span>
                  </div>
                )}
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Related Categories Navigation */}
      <section className="border-t border-silver/15 bg-charcoal py-16 text-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-silver">
              Other Fabrication Divisions
            </h2>
            <Link
              href="/categories"
              className="font-mono text-xs uppercase tracking-wider text-accent hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group flex items-center justify-between border border-silver/15 bg-graphite p-5 transition-colors hover:border-accent"
              >
                <div>
                  <span className="block font-mono text-[11px] text-accent">
                    {rel.number}
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold uppercase text-offwhite group-hover:text-accent transition-colors">
                    {rel.title}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-silver group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
