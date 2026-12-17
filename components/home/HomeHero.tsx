"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const bg = bgRef.current;
    const textGroup = textGroupRef.current;
    if (!hero || !bg || !textGroup) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.06, opacity: 0.75 },
        { scale: 1, opacity: 1, duration: 1.15, ease: "power2.out" }
      );

      gsap.from(textGroup.children, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-surface pt-28 pb-16 sm:min-h-[88vh] sm:pt-32 sm:pb-20"
    >
      {/* Full-Width Edge-to-Edge Hero Banner */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/heroes/hero-home.webp"
          alt="Structural steel truss and industrial fabrication by MountainTop Fabricators"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle Readability Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-white/95 via-white/80 to-white/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-b from-white/60 via-transparent to-white/30 md:hidden"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={textGroupRef} className="max-w-2xl space-y-5 lg:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-deep">
            <span>Hosur · Tamil Nadu</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl lg:text-[4.25rem] leading-[1.03] [text-shadow:0_1px_8px_rgba(255,255,255,0.75),0_1px_2px_rgba(23,43,77,0.1)]">
            MountainTop{" "}
            <span className="text-brand">Fabricators</span>
          </h1>

          <p className="font-display text-xl font-semibold tracking-tight text-brand-deep/90 sm:text-2xl lg:text-[1.75rem] leading-snug [text-shadow:0_1px_6px_rgba(255,255,255,0.7),0_1px_2px_rgba(23,43,77,0.08)]">
            Engineering Strength. Fabricating Possibilities.
          </p>

          <p className="max-w-lg text-sm leading-relaxed text-ink sm:text-base">
            Customised industrial fabrication and precast mould solutions.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/categories"
              className="inline-flex items-center justify-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-brand-deep"
            >
              <span>Explore Our Categories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 border border-brand/35 bg-white/95 px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
