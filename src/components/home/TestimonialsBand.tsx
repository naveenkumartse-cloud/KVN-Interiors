import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/motion/MotionPrimitives";

export function TestimonialsBand() {
  return (
    <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E2E5EA]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-8 md:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionHeading
              title="Inspect Finishes & Window Samples in Person"
              subtitle="Visit our Marudhamalai Adivaram studio in Coimbatore to examine laminates, timber veneers, and uPVC profile corners before finalizing your order."
            />
          </div>

          <RevealText
            delayMs={90}
            className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 md:p-8 space-y-5"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="w-6 h-6 text-[#C68401] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h3 className="font-display text-xl text-[#012549]">
                  Marudhamalai Adivaram Studio
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Open {BUSINESS.hours.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] transition-colors"
              >
                <span>Request Studio Appointment</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppHref(
                    "Hello KVN Interiors, I would like to schedule a studio visit in Coimbatore."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 border border-[#C68401] text-[#012549] text-xs font-medium rounded-sm hover:bg-[#FAF8F5] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#9A6500]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 border border-[#E2E5EA] text-[#012549] text-xs font-medium rounded-sm hover:border-[#012549] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
