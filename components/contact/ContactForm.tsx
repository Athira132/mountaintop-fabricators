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
            className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite placeholder:text-silver/45 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-company"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
          >
            Company Name (Optional)
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company or organisation"
            className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite placeholder:text-silver/45 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-phone"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
          >
            Phone Number <span className="text-accent">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite placeholder:text-silver/45 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
          >
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite placeholder:text-silver/45 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-category"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
        >
          Required Fabrication Category <span className="text-accent">*</span>
        </label>
        <select
          id="enquiry-category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite focus:border-accent focus:outline-none"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.title}>
              {cat.number} — {cat.title}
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
          className="block font-mono text-xs uppercase tracking-[0.16em] text-silver"
        >
          Project Requirements <span className="text-accent">*</span>
        </label>
        <textarea
          id="enquiry-requirements"
          required
          rows={4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Briefly describe your mould, casting table, shed, or mild steel fabrication requirements..."
          className="w-full border border-silver/25 bg-graphite px-4 py-3 text-sm text-offwhite placeholder:text-silver/45 focus:border-accent focus:outline-none"
        />
      </div>

      <div className="border-l-2 border-accent bg-graphite/70 px-4 py-3 text-xs leading-relaxed text-silver">
        Submitting this form prepares a structured message and opens{" "}
        <strong className="text-offwhite">WhatsApp</strong> directly with{" "}
        MountainTop Fabricators (+91 6360131435) so you can send your enquiry
        immediately.
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-graphite transition-colors hover:bg-offwhite sm:w-auto"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Continue to WhatsApp Enquiry</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
