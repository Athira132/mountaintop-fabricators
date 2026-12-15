import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";
import { createPageMetadata } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock, BlueprintRule } from "@/components/ScrollAnimations";

export const metadata = createPageMetadata({
  title: "Fabrication Categories | Precast Moulds, Tables & Sheds",
  description:
    "Explore MountainTop Fabricators' five core divisions in Hosur: Precast Moulds, Precast Casting Tables, Bridge Girder Moulds, Industrial Sheds, and MS Fabrication Works.",
  path: "/categories",
  keywords: [
    "Precast mould manufacturers in Hosur",
    "Precast casting table manufacturers",
    "Bridge girder mould manufacturers",
    "Industrial shed fabrication in Hosur",
    "MS fabrication works in Hosur",
  ],
});

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fabrication Divisions"
        title="Industrial Solutions. Engineered to Perform."
        subtitle="Five specialised fabrication verticals built for precast concrete yards, infrastructure projects, and industrial facilities."
        imageSrc="/images/gallery/hero-precast-peb.webp"
        imageAlt="MountainTop Fabricators fabrication categories overview"
        secondaryImageSrc="/images/gallery/precast-casting-table-primary.webp"
        secondaryImageAlt="Precast casting table fabrication"
        variant="layered"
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
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
                    <span className="h-px w-6 bg-brand" />
                    <span>Fabrication Division</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                    {cat.title}
                  </h2>
                  <BlueprintRule />
                  <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                    {cat.intro}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={cat.href}
                      className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                    >
                      <span>Explore {cat.shortTitle}</span>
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
