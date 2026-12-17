import Link from "next/link";
import { GALLERY_PHOTOS } from "@/config/gallery";
import { CATEGORIES } from "@/config/categories";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";

const PAGE_RANGES: [number, number][] = [
  [0, 13],
  [13, 25],
  [25, 37],
  [37, 49],
  [49, 62],
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Number(sp?.page || "1");
  const isPaginated = Number.isInteger(pageNum) && pageNum > 1 && pageNum <= PAGE_RANGES.length;

  return createPageMetadata({
    title: isPaginated
      ? `Fabrication Projects Gallery – Page ${pageNum} – MountainTop Fabricators`
      : "Fabrication Projects Gallery – MountainTop Fabricators",
    description:
      "View MountainTop Fabricators' project gallery featuring precast moulds, casting tables, bridge girder moulds, industrial sheds and custom steel fabrication works.",
    path: isPaginated ? `/gallery?page=${pageNum}` : "/gallery",
    ogImage: "/images/heroes/hero-gallery.webp",
  });
}

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const rawPage = Number(sp?.page || "1");
  const currentPage =
    Number.isInteger(rawPage) && rawPage >= 1 && rawPage <= PAGE_RANGES.length
      ? rawPage
      : 1;

  const [sliceStart, sliceEnd] = PAGE_RANGES[currentPage - 1];
  const isPaginatedSlice = currentPage > 1;

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="Project & Workshop Archive"
        title="Fabrication Gallery."
        subtitle="A direct look at our precast moulds, casting tables, bridge girder formwork, industrial sheds, and mild steel fabrication works."
        imageSrc="/images/heroes/hero-gallery.webp"
        imageAlt="Organised outdoor industrial fabrication yard showcasing steel structures, moulds, and cabins"
        animationStyle="soft-reveal"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <GalleryClient
            photos={GALLERY_PHOTOS}
            initialStart={isPaginatedSlice ? sliceStart : 0}
            initialEnd={isPaginatedSlice ? sliceEnd : 13}
            enableInfiniteScroll={!isPaginatedSlice}
          />

          {/* Crawlable Paginated Archive Links & Category Cross-Links for SEO */}
          <div className="border-t border-line pt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <nav
              aria-label="Gallery archive pages"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Archive:
              </span>
              {PAGE_RANGES.map((_, idx) => {
                const p = idx + 1;
                const active = p === currentPage;
                return (
                  <Link
                    key={p}
                    href={p === 1 ? "/gallery" : `/gallery?page=${p}`}
                    className={`border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-white text-ink hover:border-brand hover:text-brand"
                    }`}
                  >
                    Page {p}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={cat.href}
                  className="font-medium text-brand hover:underline"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
