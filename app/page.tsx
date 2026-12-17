import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { CategoriesGridSection } from "@/components/home/CategoriesGridSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock } from "@/components/ScrollAnimations";

export const metadata = createPageMetadata({
  title: "MountainTop Fabricators – Precast Mould Manufacturers in Hosur",
  description:
    "MountainTop Fabricators in Hosur specialises in customised precast moulds, casting tables, bridge girder moulds, industrial sheds and MS fabrication works.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Section 1: Full-Width Hero Banner */}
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
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-6 space-y-6">
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Fabricators in Hosur · Tamil Nadu
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                Built with Precision. Driven by Engineering.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                Based in New SIDCO Industrial Estate, Hosur, MountainTop
                Fabricators is a trusted name among precast mould manufacturers
                in Hosur and industrial fabrication specialists in Tamil Nadu.
                We deliver{" "}
                <Link
                  href="/categories/precast-moulds"
                  className="font-medium text-brand hover:underline"
                >
                  customised precast moulds
                </Link>
                ,{" "}
                <Link
                  href="/categories/precast-casting-tables"
                  className="font-medium text-brand hover:underline"
                >
                  casting tables
                </Link>
                ,{" "}
                <Link
                  href="/categories/bridge-girder-moulds"
                  className="font-medium text-brand hover:underline"
                >
                  bridge girder moulds
                </Link>
                ,{" "}
                <Link
                  href="/categories/industrial-sheds"
                  className="font-medium text-brand hover:underline"
                >
                  industrial sheds
                </Link>
                , and custom steel fabrication solutions.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                >
                  <span>About MountainTop Fabricators</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Section 3: Responsive Image-Based Categories Grid */}
      <CategoriesGridSection />

      {/* Section 4: Engineering Discipline */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-5 space-y-6">
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Custom Steel Fabrication
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                From Concept to Fabrication.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Every precast mould, casting table, and structural steel frame
                begins with disciplined fabrication detailing—translating
                project drawings into rigid, workshop-built steel assemblies
                for clients across Hosur, Bengaluru, Krishnagiri, and South
                India.
              </p>
              <div className="pt-2">
                <Link
                  href="/categories/ms-fabrication-works"
                  className="inline-flex items-center gap-2.5 border border-brand/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
                >
                  <span>Explore MS Fabrication Works</span>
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
                  src="/images/gallery/bridge-girder-mould.webp"
                  alt="Bridge girder mould steel fabrication by MountainTop Fabricators"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface shadow-sm">
                <Image
                  src="/images/gallery/ms-spider-beam.webp"
                  alt="Mild steel spider beam fabrication in Hosur"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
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
