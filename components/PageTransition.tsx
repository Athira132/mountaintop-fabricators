"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative">
      {/* Industrial shutter-inspired top wipe on route change */}
      <motion.div
        key={`shutter-${pathname}`}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "top" }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 bg-charcoal/95 border-b-2 border-accent"
      />
      <motion.div
        key={`content-${pathname}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
