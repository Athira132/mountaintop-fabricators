"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

function CraneVisualStage({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[16/9] select-none ${className}`}>
      {/* Static Mobile Hydraulic Crane & Yard */}
      <Image
        src="/images/heroes/hero-home-crane.webp"
        alt="Mobile hydraulic crane in an industrial fabrication yard"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Steel Lifting Cables locked to crane hook (86.4%, 58.5%) and cabin roof lugs */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        <line
          className="crane-cable-left"
          x1="86.4"
          y1="58.5"
          x2="82.6"
          y2="69.8"
          stroke="#1E293B"
          strokeWidth="0.22"
        />
        <line
          className="crane-cable-right"
          x1="86.4"
          y1="58.5"
          x2="90.3"
          y2="69.8"
          stroke="#1E293B"
          strokeWidth="0.22"
        />
      </svg>

      {/* Ground Contact Shadow under landing pad */}
      <div
        aria-hidden="true"
        className="crane-shadow pointer-events-none absolute z-10 rounded-full bg-brand-deep/40 blur-[6px]"
        style={{
          left: "78.8%",
          top: "91.5%",
          width: "15.2%",
          height: "2.4%",
        }}
      />

      {/* Independently Animated Portable Steel Security Cabin */}
      <div
        className="crane-cabin pointer-events-none absolute z-20"
        style={{
          left: "79.0%",
          top: "67.8%",
          width: "14.8%",
        }}
      >
        <Image
          src="/images/heroes/hero-home-cabin.webp"
          alt="Prefabricated portable steel security cabin being lowered by crane"
          width={760}
          height={729}
          priority
          className="h-auto w-full object-contain drop-shadow-xl"
        />
      </div>
    </div>
  );
}

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const textGroup = textGroupRef.current;
    if (!hero || !textGroup) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const cabins = gsap.utils.toArray<HTMLElement>(".crane-cabin");
      const shadows = gsap.utils.toArray<HTMLElement>(".crane-shadow");
      const cablesLeft = gsap.utils.toArray<SVGLineElement>(".crane-cable-left");
      const cablesRight = gsap.utils.toArray<SVGLineElement>(".crane-cable-right");

      if (prefersReduced) {
        gsap.set(cabins, { yPercent: 0 });
        gsap.set(shadows, { opacity: 0.48, scale: 1 });
        cablesLeft.forEach((el) => el.setAttribute("y2", "69.8"));
        cablesRight.forEach((el) => el.setAttribute("y2", "69.8"));
        return;
      }

      // Staggered hero typography reveal
      gsap.from(textGroup.children, {
        y: 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
      });

      // Cabin lowering animation: starts suspended just below hook, lowers smoothly onto pad over 4.6s
      const startYPercent = -38;
      const startLugY = 60.2;
      const endLugY = 69.8;
      const state = { progress: 0 };

      gsap.set(cabins, { yPercent: startYPercent });
      gsap.set(shadows, { opacity: 0.12, scale: 0.72 });
      cablesLeft.forEach((el) => el.setAttribute("y2", String(startLugY)));
      cablesRight.forEach((el) => el.setAttribute("y2", String(startLugY)));

      gsap.to(state, {
        progress: 1,
        duration: 4.6,
        delay: 0.25,
        ease: "power2.out",
        onUpdate: () => {
          const p = state.progress;
          const currentYPercent = startYPercent * (1 - p);
          const currentLugY = startLugY + (endLugY - startLugY) * p;

          gsap.set(cabins, { yPercent: currentYPercent });
          gsap.set(shadows, {
            opacity: 0.12 + 0.36 * p,
            scale: 0.72 + 0.28 * p,
          });

          cablesLeft.forEach((el) =>
            el.setAttribute("y2", currentLugY.toFixed(2))
          );
          cablesRight.forEach((el) =>
            el.setAttribute("y2", currentLugY.toFixed(2))
          );
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-surface pt-24 sm:pt-28 lg:flex lg:min-h-[88vh] lg:items-center lg:pt-32 lg:pb-20"
    >
      {/* Desktop & Laptop (lg+) Full-Bleed Synchronized 16:9 Crane Stage */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block">
        <div className="absolute right-0 bottom-0 min-h-full min-w-full aspect-[16/9]">
          <CraneVisualStage className="h-full w-full" />
        </div>
        {/* Clean Left Readability Scrim */}
        <div className="absolute inset-0 z-30 bg-gradient-to-r from-white/95 via-white/75 to-transparent lg:via-white/60" />
      </div>

      {/* Hero Typography & CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 sm:pb-6 lg:pb-0 lg:px-8">
        <div ref={textGroupRef} className="max-w-xl space-y-3.5 sm:space-y-5 lg:max-w-2xl lg:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3.5 py-1 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-brand-deep">
            <span>Hosur · Tamil Nadu</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl lg:text-[4.25rem] leading-[1.03]">
            MountainTop{" "}
            <span className="text-brand">Fabricators</span>
          </h1>

          <p className="font-display text-xl font-semibold tracking-tight text-brand-deep/90 sm:text-2xl lg:text-[1.75rem] leading-snug">
            Engineering Strength. Fabricating Possibilities.
          </p>

          <p className="max-w-lg text-sm leading-relaxed text-ink sm:text-base">
            Customised industrial fabrication and precast mould solutions.
          </p>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:gap-3">
            <Link
              href="/categories"
              className="inline-flex items-center justify-center gap-2.5 bg-brand px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-brand-deep sm:px-7 sm:py-4"
            >
              <span>Explore Our Categories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 border border-brand/35 bg-white/95 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-deep transition-colors hover:border-brand hover:bg-brand-light sm:px-7 sm:py-4"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Dedicated Mobile & Tablet (< lg) Crane + Lowering Cabin Stage */}
      <div className="relative z-10 w-full overflow-hidden border-t border-line bg-brand-light/30 lg:hidden">
        <div className="w-[145%] -ml-[45%] sm:w-full sm:ml-0">
          <CraneVisualStage className="w-full" />
        </div>
      </div>
    </section>
  );
}
