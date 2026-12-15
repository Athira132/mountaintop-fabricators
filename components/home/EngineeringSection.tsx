"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealBlock, BlueprintRule } from "@/components/ScrollAnimations";

const IndustrialScene3D = dynamic(
  () =>
    import("@/components/IndustrialScene3D").then(
      (mod) => mod.IndustrialScene3D
    ),
  { ssr: false }
);

export function EngineeringSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 sm:py-32 bg-blueprint-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              <span>Structural Geometry</span>
            </div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-offwhite sm:text-5xl lg:text-6xl leading-[0.96]">
              From Concept to Fabrication.
            </h2>
            <BlueprintRule />
            <p className="text-base leading-relaxed text-silver">
              Every precast mould, casting table, and structural steel frame
              begins with disciplined fabrication detailing—translating
              project drawings into rigid, workshop-built steel assemblies.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 border border-silver/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:border-accent hover:text-accent"
              >
                <span>Our Engineering Approach</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealBlock>

          <div className="relative h-[360px] w-full border border-silver/15 bg-graphite/70 sm:h-[440px] lg:col-span-7">
            {/* Corner technical datum markers */}
            <span className="absolute top-3 left-3 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-silver/60">
              DATUM // STEEL-FRAME-01
            </span>
            <span className="absolute bottom-3 right-3 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-accent/80">
              INTERACTIVE 3D
            </span>
            <IndustrialScene3D variant="engineering" />
          </div>
        </div>
      </div>
    </section>
  );
}
