"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { COMPANY_INFO } from "@/config/site";

export function OpeningLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    try {
      const seen = sessionStorage.getItem("mtf_intro_seen");
      if (seen) return;
      sessionStorage.setItem("mtf_intro_seen", "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-loader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-graphite bg-blueprint-dark px-6"
          aria-hidden="true"
        >
          {/* Animated metallic horizontal blueprint lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/3 left-0 right-0 h-px origin-left bg-gradient-to-r from-transparent via-silver/40 to-transparent"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-1/3 left-0 right-0 h-px origin-right bg-gradient-to-r from-transparent via-accent/50 to-transparent"
          />

          {/* Original Logo Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="bg-offwhite px-6 py-4 shadow-2xl border border-silver/20">
              <Image
                src={COMPANY_INFO.logo.src}
                alt={COMPANY_INFO.logo.alt}
                width={180}
                height={120}
                priority
                className="h-16 w-auto object-contain"
              />
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-silver">
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              <span>Hosur · Tamil Nadu</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
