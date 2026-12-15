import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { CategoriesHorizontalShowcase } from "@/components/home/CategoriesHorizontalShowcase";
import { EngineeringSection } from "@/components/home/EngineeringSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock, BlueprintRule } from "@/components/ScrollAnimations";

export const metadata = createPageMetadata({
  title:
    "MountainTop Fabricators | Precast Moulds & Industrial Fabrication in Hosur",
  description:
    "MountainTop Fabricators in Hosur, Tamil Nadu offers customised precast moulds, precast casting tables, bridge girder moulds, industrial sheds, and MS fabrication works.",
  path: "/",
  keywords: [
    "Precast mould manufacturers in Hosur",
    "Customised precast moulds",
    "Precast casting table manufacturers",
    "Industrial shed fabrication in Hosur",
    "MS fabrication works in Hosur",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* Section 1: Cinematic Hero */}
      <HomeHero />

      {/* Section 2: Company Introduction (Light Contrast Section) */}
      <section className="bg-offwhite py-24 text-graphite sm:py-32 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-graphite/15 bg-charcoal">
                <Image
                  src="/images/gallery/precast-casting-table-primary.webp"
                  alt="Precast casting table fabricated by MountainTop Fabricators in Hosur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>Hosur · Tamil Nadu</span>
              </div>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-graphite sm:text-5xl leading-[0.98]">
                Built with Precision. Driven by Engineering.
              </h2>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-steel sm:text-lg">
                Based in New SIDCO Industrial Estate, Hosur, MountainTop
                Fabricators delivers customised precast moulds, precast casting
                tables, bridge girder moulds, industrial sheds, and mild steel
                fabrication solutions tailored to industrial and infrastructure
                projects.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 bg-graphite px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-accent hover:text-graphite"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Section 3: Categories Showcase (Horizontal on Desktop, Stacked on Mobile) */}
      <CategoriesHorizontalShowcase />

      {/* Section 4: Engineering-Inspired 3D Visual Section */}
      <EngineeringSection />

      {/* Section 5: Gallery Preview */}
      <GalleryPreview />

      {/* Section 6: Contact CTA */}
      <ContactCTA />
    </>
  );
}
