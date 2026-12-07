import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SITE_MEDIA } from "@/data/media";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UpvcProfileViewer } from "@/components/interactive/UpvcProfileViewer";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";
import {
  ImageReveal,
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "uPVC Windows & Doors Installation",
  description:
    "Architectural uPVC sliding doors, casement windows, fixed glazing, and clean site installation for homes and small commercial spaces in Coimbatore.",
  path: "/upvc-windows-doors",
});

const UPVC_TYPOLOGIES = [
  {
    title: "Sliding Windows & Multi-Track Doors",
    summary:
      "Wide verandah and terrace openings where smooth sliding tracks save floor space.",
  },
  {
    title: "Casement & Side-Hung Windows",
    summary:
      "Clean mitered frames for bedrooms, studies, and front facades with generous airflow.",
  },
  {
    title: "Fixed Glazing & Ventilators",
    summary:
      "Daylight picture panels and compact ventilators aligned neatly into room elevations.",
  },
  {
    title: "New Builds & Frame Replacements",
    summary:
      "Careful site measurement and tidy installation for fresh builds or upgrades.",
  },
] as const;

export default function UpvcWindowsDoorsPage() {
  const upvcProjects = PORTFOLIO_PROJECTS.filter((p) => p.category === "upvc");

  return (
    <>
      <section className="relative bg-[#012549] text-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealText className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#F0B429]" />
              <span className="text-xs uppercase tracking-[0.18em] text-[#F0B429] font-medium">
                uPVC Windows & Doors / Installation
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em] text-balance">
              Clean Daylight Framing & Precision Site Fitting
            </h1>

            <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-[48ch]">
              uPVC sliding doors and casement windows installed neatly for homes
              and small commercial spaces.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/contact?service=upvc"
                className="group inline-flex items-center gap-2 min-h-[48px] px-7 bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5]"
              >
                <span>Enquire for uPVC Installation</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center min-h-[48px] px-6 border border-white/35 text-white text-sm font-medium rounded-sm hover:bg-white/10"
              >
                View Portfolio
              </Link>
            </div>
          </RevealText>

          <div className="lg:col-span-6">
            <ImageReveal>
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-white/15">
                <Image
                  src={SITE_MEDIA.heroUpvc.src}
                  alt={SITE_MEDIA.heroUpvc.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Interactive 3D Window Assembly Explorer */}
      <section className="bg-[#FAF8F5] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <SectionHeading
            title="Explore uPVC Window Architecture"
            subtitle="Rotate, zoom, and inspect perimeter frames, glazing, seals, and locking hardware."
          />

          <UpvcProfileViewer />
        </div>
      </section>

      {/* Typologies */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            title="Window & Door Opening Formats"
            subtitle="Configurations matched during site measurement to fit your openings."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {UPVC_TYPOLOGIES.map((item, idx) => (
              <RevealStaggerItem key={item.title} index={idx} stepMs={45}>
                <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-6 md:p-8 space-y-2.5 h-full">
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 text-[#C68401] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-2xl text-[#012549]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </RevealStaggerItem>
            ))}
          </div>

          <div className="bg-[#012549] text-white rounded-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F0B429]">
                Before You Enquire
              </span>
              <h3 className="font-display text-xl text-white mt-1">
                What Helps Prepare an Accurate Quote
              </h3>
            </div>
            <ul className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F0B429] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Whether the project is a new construction or existing frame replacement</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F0B429] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Approximate number of window or balcony door openings</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F0B429] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Preference for sliding space-saving sashes or hinged casement bays</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#F0B429] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Your Coimbatore site neighbourhood for site measurement scheduling</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* uPVC Portfolio */}
      <section className="bg-[#FAF8F5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            title="uPVC Window & Door Installations"
            subtitle="Sliding patio doors and casement elevations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upvcProjects.map((project, idx) => (
              <RevealStaggerItem key={project.slug} index={idx} stepMs={70}>
                <article className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden h-full flex flex-col justify-between">
                  <div>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group relative block aspect-[16/10] bg-[#F4F5F7] overflow-hidden"
                    >
                      <Image
                        src={project.heroImage.src}
                        alt={project.heroImage.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </Link>
                    <div className="p-6 md:p-8 space-y-2.5">
                      <span className="text-xs font-medium uppercase tracking-wider text-[#9A6500]">
                        {project.subcategory}
                      </span>
                      <h3 className="font-display text-2xl text-[#012549]">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="hover:text-[#9A6500]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 md:px-8 pb-6">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#012549] hover:text-[#9A6500] min-h-[40px]"
                    >
                      <span>View Project</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </RevealStaggerItem>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBand
        heading="Need New uPVC Windows or Frame Replacement?"
        subheading="Share your window or door scope to schedule a site measurement."
        preselectedService="upvc"
      />
    </>
  );
}
