import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_PHOTOS } from "@/config/gallery";
import { RevealBlock } from "@/components/ScrollAnimations";

const PREVIEW_PHOTOS = GALLERY_PHOTOS.slice(0, 6);

export function GalleryPreview() {
  return (
    <section className="bg-surface py-20 text-ink sm:py-28 bg-engineering-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-5xl">
              Workshop & Site Gallery
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2.5 bg-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep"
          >
            <span>View Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        {/* Image-led Grid without captions, headings, or descriptions */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {PREVIEW_PHOTOS.map((photo) => (
            <Link
              key={photo.id}
              href="/gallery"
              aria-label="View photograph in full gallery"
              className="group relative aspect-[4/3] overflow-hidden border border-line bg-white shadow-sm transition-colors hover:border-brand"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
