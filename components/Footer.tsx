import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/config/site";
import { CATEGORIES } from "@/config/categories";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-brand-light text-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with Enlarged Logo */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src={COMPANY_INFO.logo.src}
                alt={COMPANY_INFO.logo.alt}
                width={COMPANY_INFO.logo.width}
                height={COMPANY_INFO.logo.height}
                className="h-auto w-[220px] sm:w-[250px] object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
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
                className="inline-flex items-center gap-2 border border-brand/25 bg-white px-4 py-2 text-xs font-mono uppercase tracking-wider text-brand-deep transition-colors hover:bg-brand hover:text-white"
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
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-muted transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={cat.href}
                    className="text-ink-muted transition-colors hover:text-brand"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Facility & Contact
            </h2>
            <div className="space-y-3 text-sm text-ink-muted">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <address className="not-italic leading-relaxed text-ink">
                  {COMPANY_INFO.name}
                  <br />
                  {COMPANY_INFO.address.line1}
                  <br />
                  {COMPANY_INFO.address.line2}
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div className="flex flex-col gap-1">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="font-mono text-xs text-ink hover:text-brand transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand" />
                <a
                  href={COMPANY_INFO.email.href}
                  className="text-ink hover:text-brand transition-colors break-all"
                >
                  {COMPANY_INFO.email.display}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-brand/15 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.14em] text-[11px] text-brand-deep">
            New SIDCO Industrial Estate · Hosur · Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
