"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import { BRAND_ASSETS } from "@/data/media";
import { AmbientAudioControl } from "@/components/interactive/AmbientAudioControl";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/interiors", label: "Interiors" },
  { href: "/upvc-windows-doors", label: "uPVC" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        openBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#E2E5EA]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="KVN Interiors Home"
          className="inline-flex items-center shrink-0 py-1 rounded-sm"
        >
          <Image
            src={BRAND_ASSETS.logoHeader.src}
            alt={BRAND_ASSETS.logoHeader.alt}
            width={BRAND_ASSETS.logoHeader.width}
            height={BRAND_ASSETS.logoHeader.height}
            priority
            className="h-11 md:h-12 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[0.9375rem] font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#012549]"
                    : "text-[#4B5563] hover:text-[#012549]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#C68401] transition-transform duration-200 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <AmbientAudioControl variant="header" />

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#012549] hover:text-[#9A6500] transition-colors tabular-nums py-2 px-2"
          >
            <Phone className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <Link
            href="/contact"
            onClick={() =>
              trackEvent({
                name: "cta_click",
                payload: {
                  location: "header",
                  label: "Book Consultation",
                  destination: "/contact",
                },
              })
            }
            className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#012549] text-white text-sm font-medium tracking-wide rounded-sm hover:bg-[#001B36] transition-colors duration-200"
          >
            Book Consultation
          </Link>
        </div>

        <button
          ref={openBtnRef}
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setOpenPath(pathname)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E2E5EA] text-[#012549] hover:bg-[#F4F5F7] transition-colors"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#FFFFFF] flex flex-col justify-between p-6 lg:hidden overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#E2E5EA]">
              <Link
                href="/"
                onClick={() => setOpenPath(null)}
                aria-label="KVN Interiors Home"
                className="inline-flex items-center"
              >
                <Image
                  src={BRAND_ASSETS.logoHeader.src}
                  alt={BRAND_ASSETS.logoHeader.alt}
                  width={BRAND_ASSETS.logoHeader.width}
                  height={BRAND_ASSETS.logoHeader.height}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setOpenPath(null);
                  openBtnRef.current?.focus();
                }}
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E2E5EA] text-[#012549]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation Links" className="mt-6 flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={`min-h-[48px] px-3 flex items-center justify-between border-b border-[#F4F5F7] font-display text-2xl ${
                      active ? "text-[#012549] font-semibold" : "text-[#141920]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#C68401]"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 space-y-4 border-t border-[#E2E5EA]">
            <AmbientAudioControl variant="drawer" />

            <div className="text-sm text-[#4B5563] space-y-1">
              <p className="font-medium text-[#012549]">{BUSINESS.hours.summary}</p>
              <p>{BUSINESS.address.full}</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/contact"
                onClick={() => setOpenPath(null)}
                className="min-h-[48px] w-full inline-flex items-center justify-center bg-[#012549] text-white font-medium rounded-sm"
              >
                Book Consultation
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="min-h-[48px] inline-flex items-center justify-center border border-[#012549] text-[#012549] font-medium rounded-sm text-sm tabular-nums"
                >
                  Call Studio
                </a>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center border border-[#C68401] text-[#012549] font-medium rounded-sm text-sm"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
