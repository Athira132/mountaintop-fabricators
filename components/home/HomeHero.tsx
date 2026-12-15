"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const IndustrialScene3D = dynamic(
  () =>
    import("@/components/IndustrialScene3D").then(
      (mod) => mod.IndustrialScene3D
    ),
  { ssr: false }
);

export function HomeHero() {
  return (
    <section className="relative flex min-h-[94vh] items-end overflow-hidden border-b border-silver/15 bg-graphite pt-28 pb-14 sm:pb-20">
      {/* Background Photograph with Parallax-ready Layering */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/gallery/hero-precast-peb.webp"
          alt="MountainTop Fabricators precast casting tables, customised precast moulds, and PEB shed in Hosur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/95 via-graphite/60 to-transparent" />
        <div className="absolute inset-0 bg-blueprint-dark opacity-70" />
      </motion.div>

      {/* Lightweight Interactive 3D Steel Structure */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-full lg:block lg:w-[52%] opacity-90">
        <IndustrialScene3D variant="hero" />
      </div>

      {/* Animated Blueprint Datum Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0 z-20 h-px origin-left bg-gradient-to-r from-accent via-silver/40 to-transparent"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-accent"
          >
            <span className="inline-block h-1.5 w-1.5 bg-accent" />
            <span>Hosur, Tamil Nadu · Industrial Fabrication</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold uppercase tracking-tight text-offwhite sm:text-6xl md:text-7xl lg:text-[5.15rem] leading-[0.94]"
          >
            Engineered for Strength.
            <br />
            <span className="text-silver">Fabricated for Precision.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="max-w-xl text-base leading-relaxed text-silver sm:text-lg"
          >
            Custom precast moulds, casting tables, industrial structures and
            fabrication solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center"
          >
            <Link
              href="/categories"
              className="inline-flex items-center justify-center gap-2.5 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-graphite transition-colors hover:bg-offwhite"
            >
              <span>Explore Our Categories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 border border-silver/35 bg-graphite/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <span>Get in Touch</span>
            </Link>
          </motion.div>
        </div>

        {/* Minimal Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-12 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-silver/70 sm:flex"
        >
          <ArrowDown className="h-3.5 w-3.5 text-accent animate-bounce" />
          <span>Scroll to Explore</span>
        </motion.div>
      </div>
    </section>
  );
}
