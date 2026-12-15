"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";

gsap.registerPlugin(ScrollTrigger);

export function CategoriesHorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!section || !pinEl || !track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 128);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-silver/15 bg-graphite py-20 lg:py-0"
    >
      <div ref={pinRef} className="lg:flex lg:h-screen lg:flex-col lg:justify-center">
        {/* Header */}
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-offwhite sm:text-5xl">
                Fabrication Divisions
              </h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-silver transition-colors hover:text-accent"
            >
              <span>All 05 Categories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Desktop Horizontal Track / Mobile Stacked Cards */}
        <div
          ref={trackRef}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:mx-0 lg:flex lg:max-w-none lg:flex-nowrap lg:gap-8 lg:px-16"
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="group relative flex flex-col justify-between overflow-hidden border border-silver/15 bg-charcoal transition-colors duration-300 hover:border-accent/60 lg:w-[440px] lg:shrink-0 xl:w-[480px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite">
                <Image
                  src={cat.heroImage.src}
                  alt={cat.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                <span className="absolute top-4 left-4 border border-silver/25 bg-graphite/85 px-3 py-1 font-mono text-xs tracking-[0.2em] text-accent backdrop-blur-sm">
                  {cat.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-offwhite transition-colors group-hover:text-accent">
                    {cat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-silver">
                    {cat.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-silver/10 pt-4 font-mono text-xs uppercase tracking-[0.18em] text-offwhite/85">
                  <span>Explore Division</span>
                  <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
