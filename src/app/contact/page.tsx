import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { RevealText } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Consultation",
  description:
    "Send a home interiors, modular kitchen, or uPVC windows & doors enquiry to KVN Interiors in Coimbatore, or reach us directly on WhatsApp and phone.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;
  const serviceParam = resolved.service;
  const initialService =
    serviceParam === "upvc"
      ? "upvc"
      : serviceParam === "both"
        ? "both"
        : "interiors";

  return (
    <section className="bg-[#FAF8F5] py-14 md:py-20">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
        <SectionHeading
          headingLevel="h1"
          title="Start a Conversation With Our Studio"
          subtitle="Select Interiors, uPVC, or Both below—or reach us directly on WhatsApp."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Verified Contact Sidebar */}
          <RevealText className="lg:col-span-4 lg:order-1 space-y-6">
            <aside className="space-y-6">
              <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-5 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6500]">
                  Consultation Step
                </p>
                <p className="text-sm text-[#141920] leading-relaxed">
                  Share your room or opening requirements below. Our Coimbatore team responds during studio hours.
                </p>
              </div>
              <div className="bg-[#012549] text-white rounded-sm p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F0B429]">
                  Direct Studio Contact
                </span>
                <h2 className="font-display text-2xl text-white">
                  KVN Interiors, Coimbatore
                </h2>
              </div>

              <div className="space-y-4 text-sm text-white/85 leading-relaxed">
                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#F0B429] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-medium text-white hover:text-[#F0B429] tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#F0B429] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">
                      Working Hours
                    </p>
                    <p>{BUSINESS.hours.summary}</p>
                    <p className="text-xs text-white/60">Closed Sunday</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#F0B429] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">
                      Studio Address
                    </p>
                    <address className="not-italic">
                      {BUSINESS.address.full}
                    </address>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5]"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#C68401]"
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 border border-white/25 text-white text-sm font-medium rounded-sm hover:bg-white/10"
                >
                  <MapPin className="w-4 h-4 text-[#F0B429]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
              </div>
            </div>
            </aside>
          </RevealText>

          {/* Smart Conditional Form — prioritized first on mobile */}
          <div className="lg:col-span-8 order-first lg:order-2">
            <EnquiryForm key={initialService} initialService={initialService} />
          </div>
        </div>
      </div>
    </section>
  );
}
