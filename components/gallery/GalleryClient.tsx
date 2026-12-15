"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/config/gallery";

export function GalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: Math.min((index % 4) * 0.06, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={`Open gallery image ${index + 1} of ${photos.length}`}
            className="group relative aspect-[4/3] w-full overflow-hidden border border-silver/15 bg-charcoal p-2 transition-colors duration-300 hover:border-accent focus-visible:outline-accent"
          >
            <div className="relative h-full w-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen image viewer"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-graphite/96 backdrop-blur-xl p-4 sm:p-6"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center border border-silver/25 bg-charcoal text-offwhite transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative mx-auto my-4 flex h-full max-h-[78vh] w-full max-w-6xl items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-silver/25 bg-charcoal/85 text-offwhite transition-colors hover:border-accent hover:text-accent sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-full w-full px-12 sm:px-16">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-silver/25 bg-charcoal/85 text-offwhite transition-colors hover:border-accent hover:text-accent sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Hint */}
            <div className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-silver/60">
              Use arrow keys or swipe to navigate · Esc to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
