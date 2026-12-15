"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

export type HeroVariant =
  | "split-angled"
  | "layered"
  | "chamfer-banner"
  | "framed-grid";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  variant?: HeroVariant;
  backHref?: string;
  backLabel?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  secondaryImageSrc,
  secondaryImageAlt,
  variant = "split-angled",
  backHref,
  backLabel,
}: PageHeroProps) {
  const isLightBlue = variant === "layered" || variant === "framed-grid";

  return (
    <section
      className={`relative overflow-hidden border-b border-line pt-28 pb-16 sm:pt-32 sm:pb-20 ${
        isLightBlue ? "bg-brand-light/55 bg-engineering-grid" : "bg-white bg-engineering-grid"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand transition-colors hover:text-brand-deep"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>
        )}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="inline-flex items-center gap-2.5 border border-brand/20 bg-white px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-brand">
              <span className="inline-block h-1.5 w-1.5 bg-brand" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl lg:text-6xl leading-[1.02]">
              {title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {subtitle}
            </p>
            <div className="h-0.5 w-20 bg-brand" />
          </motion.div>

          {/* Distinct Visual Column per Variant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {variant === "split-angled" && (
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface shadow-md clip-diagonal-right">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            )}

            {variant === "layered" && (
              <div className="relative pb-6 pr-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-white shadow-md">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                {secondaryImageSrc && (
                  <div className="hidden sm:block absolute -bottom-2 right-0 w-48 aspect-[4/3] overflow-hidden border-2 border-white bg-surface shadow-lg">
                    <Image
                      src={secondaryImageSrc}
                      alt={secondaryImageAlt || imageAlt}
                      fill
                      sizes="200px"
                      className="object-cover object-center"
                    />
                  </div>
                )}
              </div>
            )}

            {variant === "chamfer-banner" && (
              <div className="relative pl-4 border-l-4 border-brand">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface shadow-md clip-chamfer">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            )}

            {variant === "framed-grid" && (
              <div className="border border-brand/20 bg-white p-3 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
