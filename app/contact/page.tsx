import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/config/site";
import { createPageMetadata } from "@/config/seo";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = createPageMetadata({
  title: "Contact Us | MountainTop Fabricators Hosur",
  description:
    "Contact MountainTop Fabricators at Plot No. 2, New SIDCO Industrial Estate, Hosur – 635109, Tamil Nadu. Call +91 6360131435 or +91 9663492335 for fabrication enquiries.",
  path: "/contact",
  keywords: [
    "MountainTop Fabricators contact",
    "Fabricators in Hosur phone number",
    "New SIDCO Industrial Estate Hosur",
  ],
  ogImage: "/images/gallery/ms-spider-beam.webp",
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

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Our Workshop."
        subtitle="Reach out to MountainTop Fabricators in Hosur for precast moulds, casting tables, industrial sheds, and mild steel fabrication enquiries."
        imageSrc="/images/gallery/ms-spider-beam.webp"
        imageAlt="MountainTop Fabricators workshop contact"
      />

      <section className="bg-graphite py-16 sm:py-24 bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
                  <span className="inline-block h-1.5 w-1.5 bg-accent" />
                  <span>Direct Contact</span>
                </div>
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-offwhite sm:text-4xl">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-6 border border-silver/15 bg-charcoal p-7">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-silver">
                      Workshop Address
                    </h3>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-offwhite">
                      {COMPANY_INFO.name}
                      <br />
                      {COMPANY_INFO.address.line1}
                      <br />
                      {COMPANY_INFO.address.line2}
                    </address>
                  </div>
                </div>

                <div className="border-t border-silver/10 pt-5 flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-silver">
                      Phone Numbers
                    </h3>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={phone.href}
                          className="font-mono text-base text-offwhite transition-colors hover:text-accent"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-silver/10 pt-5 flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-silver">
                      Email Address
                    </h3>
                    <a
                      href={COMPANY_INFO.email.href}
                      className="mt-1.5 block text-sm text-offwhite transition-colors hover:text-accent break-all"
                    >
                      {COMPANY_INFO.email.display}
                    </a>
                  </div>
                </div>

                <div className="border-t border-silver/10 pt-5">
                  <a
                    href={COMPANY_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-silver transition-colors hover:text-accent"
                  >
                    <span>Visit Facebook Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Structured WhatsApp Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="border border-silver/15 bg-charcoal p-7 sm:p-10">
                <div className="mb-8 space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                    WhatsApp Project Enquiry
                  </span>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-offwhite sm:text-3xl">
                    Send Your Fabrication Requirements
                  </h2>
                </div>
                <ContactForm initialCategory={initialCategory} />
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-16 border border-silver/15 bg-charcoal p-2">
            <iframe
              title="MountainTop Fabricators Location Map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0 grayscale contrast-110"
            />
          </div>
        </div>
      </section>
    </>
  );
}
