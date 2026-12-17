"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  ARTO_PROJECT_GROUP_ID,
  ARTO_PROJECT_HEADING,
  type GalleryPhoto,
} from "@/config/gallery";

const INITIAL_COUNT = 13;
const BATCH_SIZE = 12;

function GalleryTile({
  photo,
  globalIndex,
  onOpen,
  showHeading = false,
}: {
  photo: GalleryPhoto;
  globalIndex: number;
  onOpen: (index: number) => void;
  showHeading?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.38,
        delay: Math.min((globalIndex % 4) * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(globalIndex)}
        aria-label={
          photo.heading
            ? `Open ${photo.heading} in lightbox`
            : "Open photograph in lightbox"
        }
        className="group relative aspect-[4/3] w-full overflow-hidden border border-line bg-white p-2 shadow-sm transition-all duration-300 hover:border-brand hover:shadow-md focus-visible:outline-brand"
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-2 animate-pulse bg-brand-light/45"
          />
        )}
        <div className="relative h-full w-full">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onLoad={() => setLoaded(true)}
            className={`object-contain transition-all duration-500 ease-out group-hover:scale-[1.03] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </button>

      {showHeading && photo.heading && (
        <h2 className="mt-2.5 text-xs font-semibold leading-snug tracking-tight text-brand-deep sm:text-sm">
          {photo.heading}
        </h2>
      )}
    </motion.div>
  );
}

export function GalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [visibleCount, setVisibleCount] = useState(
    Math.min(INITIAL_COUNT, photos.length)
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const savedScrollY = useRef<number>(0);

  const hasMore = visibleCount < photos.length;

  // Progressive scroll loading via IntersectionObserver
  useEffect(() => {
    if (!hasMore) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => {
            // Keep all 7 Arto grouped photos together when loading batch 2
            const next = prev + BATCH_SIZE;
            if (prev === INITIAL_COUNT && next < 20) {
              return Math.min(24, photos.length);
            }
            return Math.min(next, photos.length);
          });
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, photos.length]);

  const openLightbox = useCallback((index: number) => {
    savedScrollY.current = window.scrollY;
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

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
      window.scrollTo({ top: savedScrollY.current, behavior: "auto" });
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

  // Partition visible photos into:
  // 1. Captioned items (first 13)
  // 2. Grouped project (7 Arto Mahendra Helics photos under 1 heading)
  // 3. Unlabelled photos (28 new + 14 existing)
  const { captionedItems, groupedItems, unlabelledItems } = useMemo(() => {
    const visible = photos.slice(0, visibleCount);
    const captioned: { photo: GalleryPhoto; index: number }[] = [];
    const grouped: { photo: GalleryPhoto; index: number }[] = [];
    const unlabelled: { photo: GalleryPhoto; index: number }[] = [];

    visible.forEach((photo, index) => {
      if (photo.heading) {
        captioned.push({ photo, index });
      } else if (photo.groupId === ARTO_PROJECT_GROUP_ID) {
        grouped.push({ photo, index });
      } else {
        unlabelled.push({ photo, index });
      }
    });

    return {
      captionedItems: captioned,
      groupedItems: grouped,
      unlabelledItems: unlabelled,
    };
  }, [photos, visibleCount]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const activeCaption = activePhoto?.heading || activePhoto?.groupHeading;

  return (
    <>
      <div className="space-y-16">
        {/* 1. Captioned Project Highlights (includes Imagination & Reality side by side) */}
        {captionedItems.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {captionedItems.map(({ photo, index }) => (
              <GalleryTile
                key={photo.id}
                photo={photo}
                globalIndex={index}
                onOpen={openLightbox}
                showHeading
              />
            ))}
          </div>
        )}

        {/* 2. Grouped Project Section (One Common Heading Above 7 Photographs) */}
        {groupedItems.length > 0 && (
          <div className="space-y-6 border-t border-line pt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">
              {ARTO_PROJECT_HEADING}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {groupedItems.map(({ photo, index }) => (
                <GalleryTile
                  key={photo.id}
                  photo={photo}
                  globalIndex={index}
                  onOpen={openLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* 3. Unlabelled Project Photographs (No Headings, Captions, or Empty Caption Areas) */}
        {unlabelledItems.length > 0 && (
          <div className="border-t border-line pt-12">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {unlabelledItems.map(({ photo, index }) => (
                <GalleryTile
                  key={photo.id}
                  photo={photo}
                  globalIndex={index}
                  onOpen={openLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* IntersectionObserver Sentinel for Progressive Scroll Loading */}
        {hasMore && (
          <div
            ref={sentinelRef}
            aria-hidden="true"
            className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 pt-2"
          >
            {[0, 1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-[4/3] w-full animate-pulse border border-line bg-white/70 p-2"
              >
                <div className="h-full w-full bg-brand-light/40" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen image viewer"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-surface/96 backdrop-blur-xl p-4 sm:p-6"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                {activeCaption && (
                  <p className="truncate font-display text-sm font-semibold text-brand-deep sm:text-base">
                    {activeCaption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line bg-white text-brand-deep shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-white"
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
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-line bg-white/95 text-brand-deep shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-white sm:left-2"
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
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-line bg-white/95 text-brand-deep shadow-sm transition-colors hover:border-brand hover:bg-brand hover:text-white sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Hint */}
            <div className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Use arrow keys or swipe to navigate · Esc to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
