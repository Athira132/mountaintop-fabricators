import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/config/seo";
import { COMPANY_INFO } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { RevealBlock } from "@/components/ScrollAnimations";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "About MountainTop Fabricators – Industrial Fabrication in Hosur",
  description:
    "Learn about MountainTop Fabricators, a Hosur-based industrial fabrication company offering customised precast moulds, steel structures and MS fabrication solutions.",
  path: "/about",
  ogImage: "/images/heroes/hero-about.webp",
});

const PILLARS = [
  {
    title: "Fabrication Capabilities",
    text: "Our Hosur workshop executes industrial steel fabrication in Tamil Nadu—from precast mould fabrication and casting tables to wide-span PEB sheds and custom mild steel assemblies.",
  },
  {
    title: "Custom Manufacturing Solutions",
    text: "As a custom fabrication company, we build moulds, frames, and steel structures directly to your technical drawings, site constraints, and concrete casting workflows.",
  },
  {
    title: "Engineering-Focused Approach",
    text: "We focus on structural rigidity, clean weld geometry, and practical assembly details so formwork aligns cleanly on site and industrial structures perform reliably.",
  },
  {
    title: "Commitment to Quality & Precision",
    text: "Consistent plate preparation, stiffener placement, and dimensional checks are built into our fabrication process before any mould or steel assembly leaves our floor.",
  },
];

export default function AboutPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="About MountainTop Fabricators"
        title="Precision in Every Fabrication."
        subtitle={`An industrial fabrication company in Hosur offering customised precast moulds, steel structures, and MS fabrication solutions.`}
        imageSrc="/images/heroes/hero-about.webp"
        imageAlt="Modern industrial steel fabrication workshop"
        animationStyle="zoom"
      />

      {/* Company Overview — Light-Blue Section */}
      <section className="bg-brand-light/45 py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Company Overview
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                Steel Fabricators in Hosur for Precast & Industrial Projects.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                MountainTop Fabricators operates from{" "}
                {COMPANY_INFO.address.full} As established steel fabricators in
                Hosur, we serve precast concrete manufacturers, infrastructure
                contractors, and industrial facilities across Tamil Nadu,
                Bengaluru, and South India.
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                Rather than offering one-size-fits-all templates, we work from
                client requirements and project drawings to fabricate{" "}
                <Link
                  href="/categories/precast-moulds"
                  className="font-medium text-brand hover:underline"
                >
                  customised precast moulds
                </Link>
                ,{" "}
                <Link
                  href="/categories/industrial-sheds"
                  className="font-medium text-brand hover:underline"
                >
                  industrial sheds
                </Link>
                , and mild steel assemblies built for real industrial
                environments.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
                >
                  <span>Explore Fabrication Divisions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border border-brand/35 bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
                >
                  <span>Contact Our Workshop</span>
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-white shadow-sm">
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

      {/* Capabilities & Engineering Approach — White Section */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-14 max-w-2xl space-y-4">
            <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
              How We Build
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl">
              Built for Industrial Demands.
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <RevealBlock
                key={pillar.title}
                delay={idx * 0.06}
                className="border border-line bg-surface p-8 sm:p-10 transition-colors hover:border-brand"
              >
                <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-medium">
                    Core Pillar
                  </span>
                  <CheckSquare className="h-4 w-4 text-brand" />
                </div>
                <h3 className="mb-3 font-display text-2xl font-bold tracking-tight text-brand-deep">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {pillar.text}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Image & Text Section — Light Grey-Blue */}
      <section className="bg-surface py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-white shadow-sm">
                <Image
                  src="/images/gallery/bridge-girder-mould.webp"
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
              <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Quality & Precision
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl leading-[1.02]">
                From Precast Yards to Structural Steelwork.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Whether fabricating segmented bridge girder moulds, boundary
                wall moulds, chamber moulds, or custom mild steel lifting
                beams, our focus remains on dependable fabrication that supports
                your production schedule.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 border border-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:bg-brand hover:text-white"
                >
                  <span>View Fabrication Projects Gallery</span>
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
