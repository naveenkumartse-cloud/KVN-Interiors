import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Clock, MapPin, Phone } from "lucide-react";
import {
  BUSINESS,
  CONFIRMED_CAPABILITIES,
  buildWhatsAppHref,
} from "@/data/business";
import { SITE_MEDIA } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";
import {
  ImageReveal,
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "About KVN Interiors",
  description:
    "KVN Interiors in Marudhamalai Adivaram, Coimbatore—personalized interior design, modular kitchens, renovations, and uPVC windows and doors.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#FFFFFF] border-b border-[#E2E5EA] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              headingLevel="h1"
              title="Architecture-Minded Interiors & uPVC Craft in Coimbatore"
              subtitle="Located at Marudhamalai Adivaram, we unite personalized interior planning and modular kitchens with tailored uPVC window and door installation."
            />

            <RevealText delayMs={100} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E2E5EA]">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6500]">
                  Studio Address
                </p>
                <p className="text-sm text-[#141920] leading-relaxed">
                  {BUSINESS.address.full}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6500]">
                  Hours & Direct Line
                </p>
                <p className="text-sm text-[#141920]">{BUSINESS.hours.summary}</p>
                <p className="text-sm font-medium text-[#012549] tabular-nums">
                  {BUSINESS.phoneDisplay}
                </p>
              </div>
            </RevealText>

            <RevealText delayMs={140} className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 min-h-[46px] px-6 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
              >
                <span>Book Studio Consultation</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 border border-[#E2E5EA] text-[#012549] text-sm font-medium rounded-sm hover:border-[#012549]"
              >
                <MapPin className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </RevealText>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal delayMs={60}>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-[#E2E5EA] bg-[#F4F5F7]">
                <Image
                  src={SITE_MEDIA.aboutStudio.src}
                  alt={SITE_MEDIA.aboutStudio.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Confirmed Capabilities */}
      <section className="bg-[#FAF8F5] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            title="Interiors & Renovation Capabilities"
            subtitle="Six coordinated interior disciplines shaped around homes and small commercial spaces."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONFIRMED_CAPABILITIES.filter((cap) => cap.category !== "upvc").map(
              (cap, idx) => (
                <RevealStaggerItem key={cap.id} index={idx} stepMs={45}>
                  <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 space-y-2.5 h-full">
                    <div className="flex items-center gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#C68401] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-xl text-[#012549]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>
                </RevealStaggerItem>
              )
            )}
          </div>

          {CONFIRMED_CAPABILITIES.filter((cap) => cap.category === "upvc").map(
            (cap) => (
              <div
                key={cap.id}
                className="bg-[#FFFFFF] border border-[#C68401]/40 rounded-sm p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-3xl">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A6500]">
                    Fenestration & Installation Division
                  </span>
                  <h3 className="font-display text-2xl text-[#012549]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {cap.summary}
                  </p>
                </div>
                <Link
                  href="/upvc-windows-doors"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] shrink-0"
                >
                  <span>Explore uPVC Systems</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )
          )}
        </div>
      </section>

      {/* Studio Visit & Consultation Expectations */}
      <section className="bg-[#012549] text-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            tone="dark"
            title="What to Expect at Our Marudhamalai Adivaram Studio"
            subtitle="A practical, direct consultation focused on room proportions, finish samples, and masonry openings."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RevealStaggerItem index={0}>
              <div className="border-t border-white/20 pt-5 space-y-2">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#F0B429]">
                  01 • FLOOR PLANS & SCOPE
                </span>
                <h3 className="font-display text-xl text-white">
                  Review Your Floor Plan Together
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Bring builders&apos; drawings or site photos so we can map
                  kitchen flow, storage depth, and opening clearances accurately.
                </p>
              </div>
            </RevealStaggerItem>
            <RevealStaggerItem index={1}>
              <div className="border-t border-white/20 pt-5 space-y-2">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#F0B429]">
                  02 • MATERIAL & OPENING SAMPLES
                </span>
                <h3 className="font-display text-xl text-white">
                  Inspect Finishes & Window Configurations
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Compare laminates, veneers, and colour tones alongside sliding
                  and casement uPVC frame arrangements in person.
                </p>
              </div>
            </RevealStaggerItem>
            <RevealStaggerItem index={2}>
              <div className="border-t border-white/20 pt-5 space-y-2">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#F0B429]">
                  03 • SINGLE COIMBATORE COORDINATION
                </span>
                <h3 className="font-display text-xl text-white">
                  Align Interior & Window Schedules
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Keeping interiors and uPVC under one team avoids sill-height
                  clashes, kitchen window conflicts, and unnecessary rework.
                </p>
              </div>
            </RevealStaggerItem>
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-sm text-white/85">
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F0B429]" aria-hidden="true" />
              <a href={BUSINESS.phoneHref} className="hover:underline tabular-nums">
                {BUSINESS.phoneDisplay}
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F0B429]" aria-hidden="true" />
              <span>{BUSINESS.hours.summary}</span>
            </span>
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F0B429] font-medium hover:underline"
            >
              Message on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <EnquiryCtaBand />
    </>
  );
}
