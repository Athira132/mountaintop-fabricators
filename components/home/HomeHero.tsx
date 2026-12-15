"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/config/site";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white pt-28 pb-16 sm:pt-32 sm:pb-24 bg-engineering-grid">
      {/* Soft Light-Blue Architectural Accent Panel on Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] bg-brand-light/70 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 border border-brand/20 bg-brand-light px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-brand-deep"
            >
              <span className="inline-block h-1.5 w-1.5 bg-brand" />
              <span>Hosur, Tamil Nadu · Industrial Fabrication</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl md:text-6xl lg:text-[4.15rem] leading-[1.02]"
            >
              Engineered for Strength.
              <br />
              <span className="text-brand">Fabricated with Precision.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              Custom precast moulds, casting tables, bridge girder moulds,
              industrial sheds, and mild steel fabrication solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center"
            >
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-brand-deep"
              >
                <span>Explore Categories</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 border border-brand/35 bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
              >
                <span>Contact Us</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Large Company Photograph + Subtle Logo Blueprint Reveal */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.6 }}
              animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface shadow-lg clip-chamfer"
            >
              <Image
                src="/images/gallery/hero-precast-peb.webp"
                alt="MountainTop Fabricators precast casting tables, customised precast moulds, and PEB shed in Hosur"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle Logo Reveal with Engineering Blueprint Lines */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 z-20 border border-brand/20 bg-white/95 backdrop-blur-md px-5 py-4 shadow-md"
            >
              {/* Animated blueprint datum lines around the logo */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
                className="absolute top-0 left-0 right-0 h-0.5 origin-left bg-brand"
                aria-hidden="true"
              />
              <motion.span
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
                className="absolute top-0 bottom-0 left-0 w-0.5 origin-top bg-brand/50"
                aria-hidden="true"
              />
              <div className="flex items-center gap-4">
                <Image
                  src={COMPANY_INFO.logo.src}
                  alt={COMPANY_INFO.logo.alt}
                  width={120}
                  height={80}
                  className="h-12 w-auto object-contain"
                />
                <div className="border-l border-line pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand font-medium">
                    New SIDCO Estate
                  </p>
                  <p className="text-xs text-ink-muted">Hosur · Tamil Nadu</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
