import Link from "next/link";
import { Phone, ArrowUpRight, MessageSquare } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/config/site";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-brand py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-light">
              <span className="h-px w-8 bg-brand-light" />
              <span>Start a Project</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.02]">
              Let&apos;s Build Something Strong.
            </h2>
            <p className="max-w-xl text-base text-brand-light/90 sm:text-lg">
              Discuss your precast mould, casting table, industrial shed, or
              customised mild steel fabrication requirements directly with our
              Hosur workshop.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <a
              href={COMPANY_INFO.phones[0].href}
              className="inline-flex items-center justify-center gap-2.5 bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep transition-colors hover:bg-brand-light"
            >
              <Phone className="h-4 w-4 text-brand" />
              <span>Call Now</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-white/40 bg-brand-deep/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-brand-deep"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 bg-brand-deep px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-brand-deep"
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
