import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock } from "@/components/ScrollAnimations";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Precast Moulds & Industrial Fabrication Solutions in Hosur",
  description:
    "Explore customised precast moulds, casting tables, bridge girder moulds, industrial sheds and MS fabrication solutions from MountainTop Fabricators.",
  path: "/categories",
  ogImage: "/images/heroes/hero-categories.webp",
});

export default function CategoriesPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="Fabrication Divisions"
        title="Industrial Solutions. Engineered to Perform."
        subtitle="Five specialised fabrication verticals built for precast concrete yards, infrastructure projects, and industrial facilities."
        imageSrc="/images/heroes/hero-categories.webp"
        imageAlt="Spacious industrial fabrication yard with steel structures, moulds, and cabins"
        animationStyle="parallax"
      />

      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-24">
          {CATEGORIES.map((cat, index) => {
            const isReversed = index % 2 === 1;
            return (
              <RevealBlock
                key={cat.slug}
                className="grid grid-cols-1 items-center gap-10 border-b border-line pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={cat.href}
                    className="group relative block aspect-[4/3] overflow-hidden border border-line bg-surface shadow-sm"
                  >
                    <Image
                      src={cat.heroImage.src}
                      alt={cat.heroImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div
                  className={`space-y-5 lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                    Fabrication Division
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                    {cat.title}
                  </h2>
                  <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                    {cat.intro}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={cat.href}
                      className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                    >
                      <span>Explore {cat.title}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
