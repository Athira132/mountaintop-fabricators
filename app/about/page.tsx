import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { COMPANY_INFO } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock, BlueprintRule } from "@/components/ScrollAnimations";

export const metadata = createPageMetadata({
  title: "About Us | Industrial Fabrication in Hosur",
  description:
    "Learn about MountainTop Fabricators in Hosur, Tamil Nadu—specialising in customised precast moulds, precast casting tables, bridge girder moulds, industrial sheds, and MS fabrication works.",
  path: "/about",
  keywords: [
    "MountainTop Fabricators Hosur",
    "Fabricators in Hosur",
    "Industrial fabrication in Hosur",
    "Steel fabrication in Tamil Nadu",
  ],
  ogImage: "/images/gallery/industrial-shed-primary.webp",
});

const PILLARS = [
  {
    code: "01",
    title: "Fabrication Capabilities",
    text: "Our Hosur workshop executes heavy and light structural steelwork—from precast concrete moulds and casting tables to wide-span PEB sheds and custom mild steel assemblies.",
  },
  {
    code: "02",
    title: "Custom Manufacturing Solutions",
    text: "Every project brings distinct dimensions, site constraints, and casting workflows. We fabricate moulds, frames, and steel structures directly to your technical drawings and operational requirements.",
  },
  {
    code: "03",
    title: "Engineering-Focused Approach",
    text: "We focus on structural rigidity, clean weld geometry, and practical assembly details so formwork aligns cleanly on site and industrial structures perform reliably.",
  },
  {
    code: "04",
    title: "Commitment to Quality & Precision",
    text: "Consistent plate preparation, stiffener placement, and dimensional checks are built into our fabrication process before any mould or steel assembly leaves our floor.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MountainTop Fabricators"
        title="Precision in Every Fabrication."
        subtitle={`Industrial fabrication and customised precast mould manufacturing based in ${COMPANY_INFO.location}.`}
        imageSrc="/images/gallery/industrial-shed-primary.webp"
        imageAlt="Industrial shed steel fabrication by MountainTop Fabricators in Hosur"
      />

      {/* Company Overview — Light Contrast Section */}
      <section className="bg-offwhite py-20 text-graphite sm:py-28 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>Company Overview</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-graphite sm:text-5xl leading-[0.98]">
                Custom Steel & Precast Formwork Engineering.
              </h2>
              <BlueprintRule />
              <p className="text-base leading-relaxed text-steel sm:text-lg">
                MountainTop Fabricators operates from Plot No. 2, New SIDCO
                Industrial Estate in Hosur, Tamil Nadu. We serve precast
                concrete manufacturers, infrastructure contractors, and
                industrial facilities with purpose-built steel moulds, casting
                tables, industrial sheds, and mild steel fabrication works.
              </p>
              <p className="text-base leading-relaxed text-steel">
                Rather than offering one-size-fits-all templates, we work from
                client requirements and project drawings to fabricate durable,
                practical steel solutions built for real industrial environments.
              </p>
              <div className="pt-2">
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2.5 bg-graphite px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-accent hover:text-graphite"
                >
                  <span>Explore Fabrication Divisions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-graphite/15 bg-charcoal">
                <Image
                  src="/images/gallery/hero-precast-peb.webp"
                  alt="MountainTop Fabricators precast casting tables and PEB shed"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Capabilities & Engineering Approach — Dark Section */}
      <section className="bg-graphite py-20 text-offwhite sm:py-28 bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-14 max-w-2xl space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              <span>How We Build</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-offwhite sm:text-5xl">
              Built for Industrial Demands.
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <RevealBlock
                key={pillar.code}
                delay={idx * 0.06}
                className="border border-silver/15 bg-charcoal p-8 sm:p-10"
              >
                <div className="mb-6 flex items-center justify-between border-b border-silver/10 pb-4">
                  <span className="font-mono text-sm tracking-[0.2em] text-accent">
                    {pillar.code}
                  </span>
                  <CheckSquare className="h-4 w-4 text-silver/50" />
                </div>
                <h3 className="mb-3 font-display text-2xl font-bold uppercase tracking-tight text-offwhite">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-silver sm:text-base">
                  {pillar.text}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Image & Text Section */}
      <section className="bg-offwhite py-20 text-graphite sm:py-28 bg-blueprint-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-graphite/15 bg-charcoal">
                <Image
                  src="/images/gallery/bridge-girder-mould-1.webp"
                  alt="Bridge girder mould steel fabrication by MountainTop Fabricators"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>

            <RevealBlock
              delay={0.1}
              className="order-1 lg:order-2 lg:col-span-6 space-y-6"
            >
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>Quality & Precision</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-graphite sm:text-5xl leading-[0.98]">
                From Precast Yards to Structural Steelwork.
              </h2>
              <p className="text-base leading-relaxed text-steel">
                Whether fabricating segmented bridge girder moulds, boundary
                wall moulds, chamber moulds, or custom mild steel lifting
                beams, our focus remains on dependable fabrication that supports
                your production schedule.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 border border-graphite px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-graphite transition-colors hover:bg-graphite hover:text-offwhite"
                >
                  <span>View Project Gallery</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
