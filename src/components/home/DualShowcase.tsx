import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/business";
import { SITE_MEDIA } from "@/data/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ImageReveal,
  RevealStaggerItem,
} from "@/components/motion/MotionPrimitives";

export function DualShowcase() {
  const interiors = SERVICE_PILLARS[0];
  const upvc = SERVICE_PILLARS[1];

  return (
    <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E2E5EA]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12 md:space-y-16">
        <SectionHeading
          title="Two Disciplines, One Studio"
          subtitle="Coordinated home interiors, modular kitchens, and precision uPVC window and door installations."
          action={
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 border border-[#012549] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#012549] hover:text-white transition-colors"
            >
              <span>Compare Services</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Pillar 1: Home Interiors & Modular Kitchen */}
          <RevealStaggerItem index={0} className="lg:col-span-6">
            <article className="space-y-6">
              <ImageReveal delayMs={0}>
                <Link
                  href={interiors.href}
                  className="group block relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F4F5F7]"
                >
                  <Image
                    src={SITE_MEDIA.showcaseInteriors.src}
                    alt={SITE_MEDIA.showcaseInteriors.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </Link>
              </ImageReveal>

              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#9A6500] tabular-nums">
                    {interiors.index}
                  </span>
                  <h3 className="font-display text-2xl md:text-[2rem] text-[#012549] leading-tight">
                    {interiors.title}
                  </h3>
                </div>

                <p className="text-[#4B5563] text-base leading-relaxed max-w-[48ch]">
                  Tailored room layouts, modular cabinetry, colour palettes, and
                  renovations for homes and small commercial spaces.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {interiors.highlights.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#141920]">
                      <Check
                        className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <Link
                    href={interiors.href}
                    className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#012549] hover:text-[#9A6500] transition-colors"
                  >
                    <span>Explore Home Interiors</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </RevealStaggerItem>

          {/* Pillar 2: uPVC Windows & Doors / Installation */}
          <RevealStaggerItem index={1} className="lg:col-span-6 lg:mt-10">
            <article className="space-y-6">
              <ImageReveal delayMs={20}>
                <Link
                  href={upvc.href}
                  className="group block relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F4F5F7]"
                >
                  <Image
                    src={SITE_MEDIA.showcaseUpvc.src}
                    alt={SITE_MEDIA.showcaseUpvc.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </Link>
              </ImageReveal>

              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#9A6500] tabular-nums">
                    {upvc.index}
                  </span>
                  <h3 className="font-display text-2xl md:text-[2rem] text-[#012549] leading-tight">
                    {upvc.title}
                  </h3>
                </div>

                <p className="text-[#4B5563] text-base leading-relaxed max-w-[48ch]">
                  Sliding doors, casement windows, and neat site installation for
                  new construction and frame replacements.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {upvc.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#141920]">
                      <Check
                        className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <Link
                    href={upvc.href}
                    className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#012549] hover:text-[#9A6500] transition-colors"
                  >
                    <span>Explore uPVC Systems</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </RevealStaggerItem>
        </div>
      </div>
    </section>
  );
}
