"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  backHref,
  backLabel,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden border-b border-silver/15 bg-graphite pt-28 pb-16 sm:min-h-[64vh] sm:pb-20">
      {/* Background Image with subtle dark scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/75 to-graphite/50" />
        <div className="absolute inset-0 bg-blueprint-dark opacity-60" />
      </div>

      {/* Animated blueprint datum line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0 z-10 h-px origin-left bg-gradient-to-r from-accent via-silver/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-silver transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
            <span className="inline-block h-1.5 w-1.5 bg-accent" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-bold uppercase tracking-tight text-offwhite sm:text-6xl lg:text-7xl leading-[0.95]">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
