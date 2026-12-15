import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { CategoriesGridSection } from "@/components/home/CategoriesGridSection";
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
      {/* Section 1: Bright Blue & White Hero with Logo Blueprint Reveal */}
      <HomeHero />

      {/* Section 2: Company Introduction */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface shadow-sm">
                <Image
                  src="/images/gallery/precast-casting-table-primary.webp"
                  alt="Precast casting table fabricated by MountainTop Fabricators in Hosur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-8 bg-brand" />
                <span>Hosur · Tamil Nadu</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                Built with Precision. Driven by Engineering.
              </h2>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                Based in New SIDCO Industrial Estate, Hosur, MountainTop
                Fabricators delivers customised precast moulds, precast casting
                tables, bridge girder moulds, industrial sheds, and mild steel
                fabrication solutions tailored to industrial and infrastructure
                projects.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Section 3: Responsive Image-Based Categories Grid */}
      <CategoriesGridSection />

      {/* Section 4: Engineering-Inspired Visual Section (Blue & White, No 3D) */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
                <span className="inline-block h-1.5 w-1.5 bg-brand" />
                <span>Engineering Discipline</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                From Concept to Fabrication.
              </h2>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-ink-muted">
                Every precast mould, casting table, and structural steel frame
                begins with disciplined fabrication detailing—translating
                project drawings into rigid, workshop-built steel assemblies.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 border border-brand/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
                >
                  <span>Our Engineering Approach</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock
              delay={0.1}
              className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface shadow-sm">
                <Image
                  src="/images/gallery/bridge-girder-mould-1.webp"
                  alt="Bridge girder mould steel fabrication"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface shadow-sm">
                <Image
                  src="/images/gallery/ms-spider-beam.webp"
                  alt="Mild steel spider beam fabrication"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Section 5: Gallery Preview */}
      <GalleryPreview />

      {/* Section 6: Contact CTA */}
      <ContactCTA />
    </>
  );
}
