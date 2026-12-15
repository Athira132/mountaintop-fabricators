import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/config/site";
import { CATEGORIES } from "@/config/categories";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-silver/15 bg-graphite text-offwhite bg-blueprint-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block bg-offwhite px-4 py-2.5">
              <Image
                src={COMPANY_INFO.logo.src}
                alt={COMPANY_INFO.logo.alt}
                width={160}
                height={107}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-silver">
              Industrial fabrication and customised precast mould manufacturing
              in Hosur, Tamil Nadu. Engineered for structural strength and
              dimensional precision.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MountainTop Fabricators on Facebook"
                className="inline-flex items-center gap-2 border border-silver/20 bg-charcoal px-4 py-2 text-xs font-mono uppercase tracking-wider text-silver transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
                </svg>
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-silver transition-colors hover:text-offwhite"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={cat.href}
                    className="group flex items-center gap-2 text-silver transition-colors hover:text-offwhite"
                  >
                    <span className="font-mono text-[11px] text-accent/80">
                      {cat.number}
                    </span>
                    <span>{cat.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Facility & Contact
            </h2>
            <div className="space-y-3 text-sm text-silver">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <address className="not-italic leading-relaxed">
                  {COMPANY_INFO.name}
                  <br />
                  {COMPANY_INFO.address.line1}
                  <br />
                  {COMPANY_INFO.address.line2}
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="flex flex-col gap-1">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="font-mono text-xs text-offwhite/90 hover:text-accent transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={COMPANY_INFO.email.href}
                  className="text-offwhite/90 hover:text-accent transition-colors break-all"
                >
                  {COMPANY_INFO.email.display}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-silver/15 pt-8 text-xs text-silver sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-silver/80">
            New SIDCO Industrial Estate · Hosur · Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
