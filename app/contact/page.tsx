import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/config/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Contact MountainTop Fabricators – Hosur, Tamil Nadu",
  description:
    "Contact MountainTop Fabricators at New SIDCO Industrial Estate, Hosur, for enquiries about precast moulds, casting tables and industrial fabrication services.",
  path: "/contact",
  ogImage: "/images/heroes/hero-contact.webp",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params?.category || "";
  const mapQuery = encodeURIComponent(
    `${COMPANY_INFO.name}, ${COMPANY_INFO.address.full}`
  );

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact Our Workshop."
        subtitle="Reach out to MountainTop Fabricators in Hosur for precast moulds, casting tables, industrial sheds, and mild steel fabrication enquiries."
        imageSrc="/images/heroes/hero-contact.webp"
        imageAlt="Modern blue-and-white industrial manufacturing facility entrance"
        animationStyle="soft-reveal"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                  Direct Contact
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-4xl">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-6 border border-line bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                      Workshop Address
                    </h3>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-ink">
                      {COMPANY_INFO.name}
                      <br />
                      {COMPANY_INFO.address.line1}
                      <br />
                      {COMPANY_INFO.address.line2}
                    </address>
                  </div>
                </div>

                <div className="border-t border-line pt-5 flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                      Phone Numbers
                    </h3>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={phone.href}
                          className="font-mono text-base text-ink transition-colors hover:text-brand"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-line pt-5 flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                      Email Address
                    </h3>
                    <a
                      href={COMPANY_INFO.email.href}
                      className="mt-1.5 block text-sm text-ink transition-colors hover:text-brand break-all"
                    >
                      {COMPANY_INFO.email.display}
                    </a>
                  </div>
                </div>

                <div className="border-t border-line pt-5">
                  <a
                    href={COMPANY_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand transition-colors hover:text-brand-deep"
                  >
                    <span>Visit Facebook Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Structured WhatsApp Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="border border-line bg-white p-7 shadow-sm sm:p-10">
                <div className="mb-8 space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
                    WhatsApp Project Enquiry
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">
                    Send Your Fabrication Requirements
                  </h2>
                </div>
                <ContactForm initialCategory={initialCategory} />
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-16 border border-line bg-white p-2 shadow-sm">
            <iframe
              title="MountainTop Fabricators Location Map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
