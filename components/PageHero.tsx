"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export type HeroAnimationStyle =
  | "zoom"
  | "parallax"
  | "mask-reveal"
  | "push-in"
  | "pan-along"
  | "perspective"
  | "spark-glow"
  | "soft-reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  animationStyle?: HeroAnimationStyle;
  backHref?: string;
  backLabel?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  animationStyle = "zoom",
  backHref,
  backLabel,
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const text = textRef.current;
    if (!section || !bg || !text) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(text.children, {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });

      switch (animationStyle) {
        case "zoom":
          gsap.fromTo(
            bg,
            { scale: 1.08, opacity: 0.8 },
            { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }
          );
          break;
        case "parallax":
          gsap.to(bg, {
            yPercent: 10,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          break;
        case "mask-reveal":
          gsap.fromTo(
            bg,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.15, ease: "power3.out" }
          );
          break;
        case "push-in":
          gsap.fromTo(
            bg,
            { scale: 1 },
            { scale: 1.055, duration: 4.5, ease: "power1.out" }
          );
          break;
        case "pan-along":
          gsap.fromTo(
            bg,
            { scale: 1.06, xPercent: -2 },
            { scale: 1.06, xPercent: 2, duration: 5, ease: "power1.inOut" }
          );
          break;
        case "perspective":
          gsap.fromTo(
            bg,
            { scale: 1.06, opacity: 0.85 },
            { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" }
          );
          break;
        case "spark-glow":
        case "soft-reveal":
        default:
          gsap.fromTo(
            bg,
            { scale: 1.04, opacity: 0.85 },
            { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" }
          );
          break;
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [animationStyle]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[58vh] items-center overflow-hidden bg-surface pt-32 pb-16 sm:min-h-[64vh] sm:pt-36 sm:pb-20"
    >
      {/* Full-Width Edge-to-Edge Background Image */}
      <div ref={bgRef} className="absolute inset-0 z-0 will-change-transform">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle spark/lighting shimmer for MS Fabrication */}
      {animationStyle === "spark-glow" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-amber-200/10 to-brand/10 animate-pulse"
        />
      )}

      {/* Readability Scrim (Left-to-Right Light Scrim) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-white/95 via-white/82 to-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-b from-white/50 via-transparent to-white/30 sm:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand transition-colors hover:text-brand-deep"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Link>
        )}

        <div ref={textRef} className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-deep">
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl lg:text-6xl leading-[1.03]">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
