"use client";

import { motion } from "motion/react";
import { buildWhatsAppUrl } from "@/config/site";

export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MountainTop Fabricators on WhatsApp"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl ring-1 ring-white/20 transition-shadow hover:shadow-[0_0_24px_rgba(37,211,102,0.45)] sm:px-5"
    >
      <svg
        className="h-5 w-5 shrink-0 fill-current"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.651 1.787 6.677L2.667 29.333l6.837-1.792A13.277 13.277 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667zm7.768 18.885c-.325.912-1.883 1.744-2.619 1.856-.699.101-1.584.144-2.555-.165-.587-.187-1.339-.437-2.299-.853-4.048-1.749-6.693-5.824-6.896-6.096-.203-.272-1.648-2.192-1.648-4.181s1.045-2.965 1.419-3.371c.373-.405.811-.507 1.083-.507.267 0 .539.005.773.016.245.011.576-.096.901.688.325.784 1.109 2.715 1.205 2.912.096.197.16.427.032.688-.128.261-.192.427-.384.656-.192.229-.405.512-.576.688-.192.192-.395.4-.171.784.224.384.997 1.648 2.144 2.672 1.472 1.312 2.715 1.717 3.099 1.909.384.192.608.16.832-.096.224-.256.96-1.12 1.216-1.504.256-.384.512-.32.864-.192.352.128 2.24 1.056 2.624 1.248.384.192.64.288.736.448.096.16.096.928-.229 1.84z" />
      </svg>
      <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
