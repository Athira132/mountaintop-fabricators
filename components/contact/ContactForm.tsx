"use client";

import { useState } from "react";
import { MessageSquare, ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";
import { buildWhatsAppUrl } from "@/config/site";

export function ContactForm({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(
    initialCategory || CATEGORIES[0].title
  );
  const [requirements, setRequirements] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      "Hello MountainTop Fabricators,",
      "",
      "I would like to submit a fabrication enquiry:",
      `Name: ${name.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Required Category: ${category}`,
      `Project Requirements: ${requirements.trim()}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/55 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-company"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Company Name (Optional)
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company or organisation"
            className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/55 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-phone"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Phone Number <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/55 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/55 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-category"
          className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
        >
          Required Fabrication Category <span className="text-brand">*</span>
        </label>
        <select
          id="enquiry-category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.title}>
              {cat.title}
            </option>
          ))}
          <option value="Custom Fabrication Requirement">
            Custom Fabrication Requirement
          </option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-requirements"
          className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
        >
          Project Requirements <span className="text-brand">*</span>
        </label>
        <textarea
          id="enquiry-requirements"
          required
          rows={4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Briefly describe your mould, casting table, shed, or mild steel fabrication requirements..."
          className="w-full border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/55 focus:border-brand focus:bg-white focus:outline-none"
        />
      </div>

      <div className="border-l-2 border-brand bg-brand-light/70 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        Submitting this form prepares a structured message and opens{" "}
        <strong className="text-brand-deep">WhatsApp</strong> directly with
        MountainTop Fabricators (+91 6360131435) so you can send your enquiry
        immediately.
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 bg-brand px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brand-deep sm:w-auto"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Continue to WhatsApp Enquiry</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
