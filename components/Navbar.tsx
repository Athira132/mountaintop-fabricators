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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/96 backdrop-blur-md border-b border-line shadow-sm py-2.5"
            : "bg-white/95 backdrop-blur-sm border-b border-line/70 py-3"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Enlarged Official Logo (180-200px mobile, 240-260px desktop) */}
          <Link
            href="/"
            className="group flex shrink-0 items-center"
            aria-label="MountainTop Fabricators Home"
          >
            <Image
              src={COMPANY_INFO.logo.src}
              alt={COMPANY_INFO.logo.alt}
              width={COMPANY_INFO.logo.width}
              height={COMPANY_INFO.logo.height}
              priority
              className="h-auto w-[180px] sm:w-[205px] lg:w-[248px] object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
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
                        className={`text-sm font-medium tracking-wide transition-colors ${
                          isActive
                            ? "text-brand font-semibold"
                            : "text-ink hover:text-brand"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        aria-expanded={dropdownOpen}
                        aria-label="Toggle Categories menu"
                        className="p-1 text-ink-muted hover:text-brand transition-colors"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180 text-brand" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full pt-3 w-72">
                        <div className="border border-line bg-white p-2 shadow-xl">
                          <div className="px-3 py-2 border-b border-line flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                              Fabrication Divisions
                            </span>
                            <Link
                              href="/categories"
                              className="font-mono text-[11px] uppercase tracking-wider text-brand hover:underline"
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
                                      ? "bg-brand-light text-brand font-semibold"
                                      : "text-ink hover:bg-surface hover:text-brand"
                                  }`}
                                >
                                  <span className="font-medium">{cat.title}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-brand opacity-0 transition-all group-hover:opacity-100" />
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
                  className={`text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-brand font-semibold"
                      : "text-ink hover:text-brand"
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
              className="hidden xl:flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-brand transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-brand" />
              <span>{COMPANY_INFO.phones[0].display}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-deep"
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
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex items-center justify-center border border-line bg-surface p-2.5 text-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-brand" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[96px] sm:top-[108px] bottom-0 z-50 overflow-y-auto bg-white border-t border-line lg:hidden">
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
                  <div key={item.href} className="border-b border-line py-3">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={`font-display text-2xl font-semibold tracking-tight ${
                          isActive ? "text-brand" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCatOpen((prev) => !prev)}
                        aria-expanded={mobileCatOpen}
                        aria-label="Expand categories"
                        className="p-2 text-ink-muted"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            mobileCatOpen ? "rotate-180 text-brand" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileCatOpen && (
                      <div className="mt-3 flex flex-col gap-2 pl-3 border-l-2 border-brand/30">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={cat.href}
                            className="py-1.5 text-sm font-medium text-ink-muted hover:text-brand"
                          >
                            {cat.title}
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
                  className={`border-b border-line py-3 font-display text-2xl font-semibold tracking-tight ${
                    isActive ? "text-brand" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 bg-brand px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY_INFO.phones[0].href}
                className="flex items-center justify-center gap-2 border border-line bg-surface px-6 py-3.5 font-mono text-sm text-ink"
              >
                <Phone className="h-4 w-4 text-brand" />
                <span>{COMPANY_INFO.phones[0].display}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
