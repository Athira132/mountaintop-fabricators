"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const cabinGroupRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const cableLeftRef = useRef<SVGLineElement>(null);
  const cableRightRef = useRef<SVGLineElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const cabin = cabinGroupRef.current;
    const shadow = shadowRef.current;
    const cLeft = cableLeftRef.current;
    const cRight = cableRightRef.current;
    const textGroup = textGroupRef.current;
    if (!hero || !cabin || !shadow || !cLeft || !cRight || !textGroup) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(cabin, { y: 0 });
      gsap.set(shadow, { opacity: 0.45, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Staggered typography reveal
      gsap.from(textGroup.children, {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
      });

      // Cabin lowering animation (4.8s smooth, controlled, runs once)
      const state = { dropProgress: 0 };
      const startY = -115;

      gsap.set(cabin, { y: startY });
      gsap.set(shadow, { opacity: 0.12, scale: 0.8 });

      gsap.to(state, {
        dropProgress: 1,
        duration: 4.8,
        delay: 0.25,
        ease: "power2.out",
        onUpdate: () => {
          const p = state.dropProgress;
          const currentY = startY * (1 - p);
          gsap.set(cabin, { y: currentY });
          gsap.set(shadow, {
            opacity: 0.12 + 0.34 * p,
            scale: 0.8 + 0.2 * p,
          });

          // Update SVG cable endpoints dynamically with the lowering cabin
          const lugY = 66 + (currentY / 5.5);
          cLeft.setAttribute("y2", String(lugY));
          cRight.setAttribute("y2", String(lugY));
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-surface pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Full-Width Edge-to-Edge Crane Yard Photograph */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full">
          <Image
            src="/images/heroes/hero-home-crane.webp"
            alt="Mobile hydraulic crane in an industrial fabrication yard"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_center] sm:object-right"
          />

          {/* Independent Lowering Portable Steel Cabin + Lifting Cables (aligned to crane hook on desktop/tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
          >
            {/* Steel Lifting Cables connecting crane hook to cabin roof lugs */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <line
                ref={cableLeftRef}
                x1="86.2"
                y1="57.5"
                x2="82.5"
                y2="66"
                stroke="#253247"
                strokeWidth="0.18"
              />
              <line
                ref={cableRightRef}
                x1="86.2"
                y1="57.5"
                x2="90.2"
                y2="66"
                stroke="#253247"
                strokeWidth="0.18"
              />
            </svg>

            {/* Ground Contact Shadow */}
            <div
              ref={shadowRef}
              className="absolute bottom-[10%] right-[4%] h-4 w-[18%] rounded-full bg-brand-deep/35 blur-md"
            />

            {/* Portable Steel Security Cabin */}
            <div
              ref={cabinGroupRef}
              className="absolute bottom-[11%] right-[4.5%] w-[17%] max-w-[260px]"
            >
              <Image
                src="/images/heroes/hero-home-cabin.webp"
                alt="Prefabricated portable steel security cabin"
                width={760}
                height={729}
                priority
                className="h-auto w-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Clean Readability Scrim on Left for Typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent md:via-white/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/25 md:hidden" />
      </div>

      {/* Left-Aligned Editorial Typography & CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={textGroupRef} className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-deep">
            <span>Hosur · Tamil Nadu</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.03]">
            Engineering Strength.
            <br />
            <span className="text-brand">Fabricating Possibilities.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-ink sm:text-lg">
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
