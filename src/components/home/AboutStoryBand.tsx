import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { BUSINESS, CONFIRMED_CAPABILITIES } from "@/data/business";
import { SITE_MEDIA } from "@/data/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ImageReveal,
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export function AboutStoryBand() {
  return (
    <section className="bg-[#FAF8F5] py-16 md:py-24">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <ImageReveal delayMs={40}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#F4F5F7] border border-[#E2E5EA]">
              <Image
                src={SITE_MEDIA.aboutStudio.src}
                alt={SITE_MEDIA.aboutStudio.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </ImageReveal>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
            title="Materiality & Craft in Coimbatore"
            subtitle="Personalized space planning, modular kitchens, and precision uPVC window and door installations under one roof."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {CONFIRMED_CAPABILITIES.slice(0, 6).map((cap, idx) => (
              <RevealStaggerItem key={cap.id} index={idx} stepMs={50}>
                <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm px-4 py-3 text-sm font-medium text-[#012549]">
                  {cap.title}
                </div>
              </RevealStaggerItem>
            ))}
          </div>

          <RevealText
            delayMs={140}
            className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-[#4B5563]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C68401] shrink-0" aria-hidden="true" />
              <span>
                {BUSINESS.address.line2}, {BUSINESS.address.city}
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C68401] shrink-0" aria-hidden="true" />
              <span>{BUSINESS.hours.summary}</span>
            </span>
          </RevealText>

          <RevealText delayMs={180} className="pt-1">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 min-h-[46px] px-6 border border-[#012549] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#012549] hover:text-white transition-colors"
            >
              <span>About KVN Interiors</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
