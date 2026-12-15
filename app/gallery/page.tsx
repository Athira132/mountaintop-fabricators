import { GALLERY_PHOTOS } from "@/config/gallery";
import { createPageMetadata } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { ContactCTA } from "@/components/ContactCTA";

export const metadata = createPageMetadata({
  title: "Gallery | MountainTop Fabricators Hosur",
  description:
    "View photographs of precast moulds, precast casting tables, bridge girder moulds, industrial sheds, and mild steel fabrication works by MountainTop Fabricators in Hosur.",
  path: "/gallery",
  keywords: [
    "Precast moulds gallery",
    "MountainTop Fabricators projects",
    "Industrial fabrication Hosur",
  ],
  ogImage: "/images/gallery/hero-precast-peb.webp",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Project & Workshop Archive"
        title="Fabrication Gallery."
        subtitle="A direct look at our precast moulds, casting tables, bridge girder formwork, industrial sheds, and mild steel fabrication works."
        imageSrc="/images/heroes/hero-gallery.webp"
        imageAlt="Organised outdoor industrial fabrication yard showcasing steel structures, moulds, and cabins"
        animationStyle="soft-reveal"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient photos={GALLERY_PHOTOS} />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
