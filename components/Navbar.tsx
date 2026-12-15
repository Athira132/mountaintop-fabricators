"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/config/site";
import { CATEGORIES } from "@/config/categories";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-graphite/92 backdrop-blur-md border-b border-silver/15 py-3"
          : "bg-gradient-to-b from-graphite/90 via-graphite/55 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Original Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-accent"
          aria-label="MountainTop Fabricators Home"
        >
          <div className="bg-offwhite px-2.5 py-1.5 shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
            <Image
              src={COMPANY_INFO.logo.src}
              alt={COMPANY_INFO.logo.alt}
              width={132}
              height={88}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if ("hasDropdown" in item && item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                        isActive
                          ? "text-accent"
                          : "text-offwhite/90 hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      aria-label="Toggle Categories menu"
                      className="p-1 text-silver hover:text-accent transition-colors"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-accent" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full pt-3 w-80">
                      <div className="border border-silver/20 bg-charcoal/95 backdrop-blur-xl p-2 shadow-2xl">
                        <div className="px-3 py-2 border-b border-silver/10 flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                            Fabrication Divisions
                          </span>
                          <Link
                            href="/categories"
                            className="font-mono text-[10px] uppercase tracking-wider text-accent hover:underline"
                          >
                            View All
                          </Link>
                        </div>
                        <div className="mt-1 flex flex-col">
                          {CATEGORIES.map((cat) => {
                            const catActive = pathname === cat.href;
                            return (
                              <Link
                                key={cat.slug}
                                href={cat.href}
                                className={`group flex items-center justify-between px-3 py-2.5 text-sm transition-colors ${
                                  catActive
                                    ? "bg-accent/15 text-accent"
                                    : "text-offwhite/90 hover:bg-steel/70 hover:text-offwhite"
                                }`}
                              >
                                <span className="flex items-center gap-3">
                                  <span className="font-mono text-xs text-accent">
                                    {cat.number}
                                  </span>
                                  <span className="font-medium">
                                    {cat.title}
                                  </span>
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-silver opacity-0 transition-all group-hover:opacity-100 group-hover:text-accent" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-offwhite/90 hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={COMPANY_INFO.phones[0].href}
            className="flex items-center gap-1.5 font-mono text-xs text-silver hover:text-offwhite transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-accent" />
            <span>{COMPANY_INFO.phones[0].display}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-graphite transition-all hover:bg-offwhite"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center border border-silver/25 bg-charcoal/80 p-2.5 text-offwhite lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto bg-graphite/98 backdrop-blur-xl border-t border-silver/15 lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col px-6 py-8 gap-2"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if ("hasDropdown" in item && item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="border-b border-silver/10 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={`font-display text-2xl font-semibold uppercase tracking-tight ${
                          isActive ? "text-accent" : "text-offwhite"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCatOpen((prev) => !prev)}
                        aria-expanded={mobileCatOpen}
                        aria-label="Expand categories"
                        className="p-2 text-silver"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            mobileCatOpen ? "rotate-180 text-accent" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileCatOpen && (
                      <div className="mt-3 flex flex-col gap-2 pl-3 border-l border-accent/40">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={cat.href}
                            className="flex items-center gap-3 py-1.5 text-sm text-silver hover:text-offwhite"
                          >
                            <span className="font-mono text-xs text-accent">
                              {cat.number}
                            </span>
                            <span>{cat.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b border-silver/10 py-3 font-display text-2xl font-semibold uppercase tracking-tight ${
                    isActive ? "text-accent" : "text-offwhite"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-graphite"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY_INFO.phones[0].href}
                className="flex items-center justify-center gap-2 border border-silver/25 px-6 py-3.5 font-mono text-sm text-offwhite"
              >
                <Phone className="h-4 w-4 text-accent" />
                <span>{COMPANY_INFO.phones[0].display}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
