"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";

export function CategoriesGridSection() {
  return (
    <section className="border-y border-line bg-brand-light/45 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl">
              Fabrication Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand transition-colors hover:text-brand-deep"
          >
            <span>Explore All Categories</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Editorial Responsive Grid: 2 featured on top, 3 balanced below */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {CATEGORIES.map((cat, idx) => {
            const isTopRow = idx < 2;
            const spanClass = isTopRow
              ? "lg:col-span-3"
              : "lg:col-span-2";

            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={spanClass}
              >
                <Link
                  href={cat.href}
                  className="group relative flex h-full flex-col overflow-hidden border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-md"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-surface ${
                      isTopRow ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={cat.heroImage.src}
                      alt={cat.heroImage.alt}
                      fill
                      sizes={
                        isTopRow
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 100vw, 33vw"
                      }
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-brand-deep transition-colors group-hover:text-brand">
                        {cat.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {cat.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.14em] text-brand">
                      <span>Explore More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Animated blue bottom accent bar */}
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
