import Link from "next/link";
import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import { BRAND_ASSETS } from "@/data/media";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#012549] text-white border-t border-[#012549]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Plate & Studio Identity */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block bg-[#FFFFFF] p-4 rounded-sm border border-white/15 max-w-[340px]">
              <Image
                src={BRAND_ASSETS.logoFull.src}
                alt={BRAND_ASSETS.logoFull.alt}
                width={BRAND_ASSETS.logoFull.width}
                height={BRAND_ASSETS.logoFull.height}
                className="w-full h-auto object-contain"
              />
            </div>

            <p className="text-sm md:text-[0.9375rem] text-white/80 leading-relaxed max-w-[44ch]">
              Coimbatore interior design and uPVC fenestration studio delivering
              personalized home interiors, modular kitchens, renovations, and
              tailored uPVC window and door installations.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-white/25 text-white text-sm font-medium rounded-sm hover:bg-white/10 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#F0B429]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Services Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg text-white">Services</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/services" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/interiors" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  Home Interiors & Modular Kitchen
                </Link>
              </li>
              <li>
                <Link href="/upvc-windows-doors" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  uPVC Windows & Doors
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  Project Portfolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg text-white">Studio</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  About KVN Interiors
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  Book Consultation
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F0B429] transition-colors py-1 inline-block">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-lg text-white">Visit & Contact</h2>
            <div className="space-y-3 text-sm text-white/80 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F0B429] shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic">{BUSINESS.address.full}</address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F0B429] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#F0B429] transition-colors tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F0B429] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS.hours.summary}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/70 pb-24 lg:pb-0">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="tabular-nums">
            Coimbatore, Tamil Nadu • {BUSINESS.hours.summary}
          </p>
        </div>
      </div>
    </footer>
  );
}
