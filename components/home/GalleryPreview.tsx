import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_PHOTOS } from "@/config/gallery";
import { RevealBlock } from "@/components/ScrollAnimations";

const PREVIEW_PHOTOS = GALLERY_PHOTOS.slice(0, 6);

export function GalleryPreview() {
  return (
    <section className="bg-offwhite py-24 text-graphite sm:py-32 bg-blueprint-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
              <span className="h-px w-8 bg-accent" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-graphite sm:text-5xl">
              Workshop & Site Gallery
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2.5 bg-graphite px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-accent hover:text-graphite"
          >
            <span>View Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        {/* Image-led Grid without individual captions, headings, or descriptions */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {PREVIEW_PHOTOS.map((photo) => (
            <Link
              key={photo.id}
              href="/gallery"
              aria-label="View photograph in full gallery"
              className="group relative aspect-[4/3] overflow-hidden border border-graphite/15 bg-charcoal/5"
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
