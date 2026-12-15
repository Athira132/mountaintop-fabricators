import Link from "next/link";
import { Phone, ArrowUpRight, MessageSquare } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/config/site";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden border-t border-silver/15 bg-charcoal py-24 sm:py-32 bg-blueprint-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              <span>Start a Project</span>
            </div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-offwhite sm:text-6xl lg:text-7xl leading-[0.95]">
              Let&apos;s Build Something Strong.
            </h2>
            <p className="max-w-xl text-base text-silver sm:text-lg">
              Discuss your precast mould, casting table, industrial shed, or
              customised mild steel fabrication requirements directly with our
              Hosur workshop.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <a
              href={COMPANY_INFO.phones[0].href}
              className="inline-flex items-center justify-center gap-2.5 bg-offwhite px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-graphite transition-colors hover:bg-accent"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-silver/30 bg-graphite/60 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-offwhite transition-colors hover:border-accent hover:text-accent"
            >
              <MessageSquare className="h-4 w-4 text-accent" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-accent px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-graphite transition-colors hover:bg-offwhite"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
