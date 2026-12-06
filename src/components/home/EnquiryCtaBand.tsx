import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppHref } from "@/data/business";
import {
  HairlineReveal,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export function EnquiryCtaBand({
  heading = "Ready to Plan Your Space?",
  subheading = "Share your requirement online or connect directly with our Coimbatore studio on WhatsApp.",
  preselectedService,
}: {
  heading?: string;
  subheading?: string;
  preselectedService?: "interiors" | "upvc";
}) {
  const contactHref = preselectedService
    ? `/contact?service=${preselectedService}`
    : "/contact";

  return (
    <section className="bg-[#F4F5F7] border-t border-[#E2E5EA] py-16 md:py-24">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
        <RevealText className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <HairlineReveal />
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] text-[#012549] leading-[1.12] tracking-[-0.02em] text-balance">
              {heading}
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed max-w-[52ch]">
              {subheading}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href={contactHref}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] transition-colors"
            >
              <span>Request Consultation</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 border border-[#C68401] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#9A6500]" aria-hidden="true" />
              <span>WhatsApp {BUSINESS.whatsappDisplay}</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 border border-[#E2E5EA] text-[#012549] text-sm font-medium rounded-sm hover:border-[#012549] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
              <span>Call</span>
            </a>
          </div>
        </RevealText>
      </div>
    </section>
  );
}
