import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/business";
import { SITE_MEDIA } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";
import { ImageReveal, RevealStaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Services — Home Interiors & uPVC Windows and Doors",
  description:
    "Explore KVN Interiors' two core service divisions in Coimbatore: Home Interiors & Modular Kitchens, and uPVC Windows & Doors / Installation.",
  path: "/services",
});

export default function ServicesPage() {
  const interiors = SERVICE_PILLARS[0];
  const upvc = SERVICE_PILLARS[1];

  return (
    <>
      <section className="bg-[#FFFFFF] border-b border-[#E2E5EA] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            headingLevel="h1"
            title="Two Focused Services, Coordinated Together"
            subtitle="Home Interiors & Modular Kitchens paired seamlessly with uPVC Windows & Doors installation."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <RevealStaggerItem index={0}>
              <article className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <ImageReveal>
                    <div className="relative aspect-[16/10] bg-[#F4F5F7]">
                      <Image
                        src={SITE_MEDIA.showcaseInteriors.src}
                        alt={SITE_MEDIA.showcaseInteriors.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </ImageReveal>

                  <div className="p-6 md:p-8 space-y-4">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#9A6500]">
                      PILLAR {interiors.index}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl text-[#012549]">
                      {interiors.title}
                    </h2>
                    <ul className="space-y-2 pt-1">
                      {interiors.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#141920]"
                        >
                          <Check
                            className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 md:p-8 pt-0 flex flex-wrap gap-3">
                  <Link
                    href="/interiors"
                    className="group inline-flex items-center gap-2 min-h-[46px] px-6 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
                  >
                    <span>Explore Home Interiors</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contact?service=interiors"
                    className="inline-flex items-center min-h-[46px] px-5 border border-[#012549] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FFFFFF]"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            </RevealStaggerItem>

            <RevealStaggerItem index={1}>
              <article className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <ImageReveal delayMs={100}>
                    <div className="relative aspect-[16/10] bg-[#F4F5F7]">
                      <Image
                        src={SITE_MEDIA.showcaseUpvc.src}
                        alt={SITE_MEDIA.showcaseUpvc.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </ImageReveal>

                  <div className="p-6 md:p-8 space-y-4">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#9A6500]">
                      PILLAR {upvc.index}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl text-[#012549]">
                      {upvc.title}
                    </h2>
                    <ul className="space-y-2 pt-1">
                      {upvc.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#141920]"
                        >
                          <Check
                            className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 md:p-8 pt-0 flex flex-wrap gap-3">
                  <Link
                    href="/upvc-windows-doors"
                    className="group inline-flex items-center gap-2 min-h-[46px] px-6 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
                  >
                    <span>Explore uPVC Systems</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contact?service=upvc"
                    className="inline-flex items-center min-h-[46px] px-5 border border-[#012549] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FFFFFF]"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            </RevealStaggerItem>
          </div>
        </div>
      </section>

      {/* Direct Division Comparison & Combined Coordination */}
      <section className="bg-[#FAF8F5] py-14 md:py-20 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <SectionHeading
            title="Comparing KVN's Two Service Divisions"
            subtitle="Choose one dedicated service or coordinate both under the same Coimbatore team."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6500]">
                01. Home Interiors
              </span>
              <h3 className="font-display text-xl text-[#012549]">
                Best for Full Rooms & Kitchens
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Ideal when planning a modular kitchen, wardrobe layouts, space
                planning, colour palettes, or home and small commercial
                renovations.
              </p>
              <Link
                href="/contact?service=interiors"
                className="inline-flex items-center text-sm font-semibold text-[#012549] hover:text-[#9A6500] pt-1"
              >
                Plan Home Interiors →
              </Link>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6500]">
                02. uPVC Windows & Doors
              </span>
              <h3 className="font-display text-xl text-[#012549]">
                Best for Openings & Replacements
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Ideal for new window or terrace sliding door installations,
                casement bays, fixed glazing, or neat replacement of existing
                frames.
              </p>
              <Link
                href="/contact?service=upvc"
                className="inline-flex items-center text-sm font-semibold text-[#012549] hover:text-[#9A6500] pt-1"
              >
                Plan uPVC Openings →
              </Link>
            </div>

            <div className="bg-[#012549] text-white rounded-sm p-6 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0B429]">
                03. Combined Scope
              </span>
              <h3 className="font-display text-xl text-white">
                Seamless Single-Studio Coordination
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Coordinating cabinetry, curtain pelmets, and window openings
                together avoids awkward sill clashes and reduces site handoffs.
              </p>
              <Link
                href="/contact?service=both"
                className="inline-flex items-center text-sm font-semibold text-[#F0B429] hover:underline pt-1"
              >
                Enquire for Both →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCtaBand />
    </>
  );
}
