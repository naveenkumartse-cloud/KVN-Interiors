import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CONFIRMED_CAPABILITIES } from "@/data/business";
import { SITE_MEDIA } from "@/data/media";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Interior3DExperience } from "@/components/interactive/Interior3DExperience";
import { InteriorHotspotExplorer } from "@/components/interactive/InteriorHotspotExplorer";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";
import {
  ImageReveal,
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Interiors & Modular Kitchens",
  description:
    "Personalized home interior design, modular kitchens, space planning, colour selection, furniture & décor guidance, and renovations by KVN Interiors in Coimbatore.",
  path: "/interiors",
});

export default function InteriorsPage() {
  const interiorCapabilities = CONFIRMED_CAPABILITIES.filter(
    (c) => c.category === "interiors" || c.category === "both"
  );
  const interiorProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.category === "interiors"
  );

  return (
    <>
      <section className="relative bg-[#012549] text-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealText className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#F0B429]" />
              <span className="text-xs uppercase tracking-[0.18em] text-[#F0B429] font-medium">
                Home Interiors & Modular Kitchen
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em] text-balance">
              Thoughtful Spaces Tailored to Everyday Living
            </h1>

            <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-[48ch]">
              Modular kitchens, space planning, colour direction, and renovations
              for homes and small commercial spaces.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/contact?service=interiors"
                className="group inline-flex items-center gap-2 min-h-[48px] px-7 bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5]"
              >
                <span>Plan Your Home Interiors</span>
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
                  src={SITE_MEDIA.showcaseInteriors.src}
                  alt={SITE_MEDIA.showcaseInteriors.alt}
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

      {/* Confirmed Interior Capabilities */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            title="What Our Interiors Practice Covers"
            subtitle="Proportion, storage utility, and cohesive finishes across every room."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interiorCapabilities.map((item, idx) => (
              <RevealStaggerItem key={item.id} index={idx} stepMs={55}>
                <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-6 md:p-7 space-y-2.5 h-full">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#9A6500] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl text-[#012549]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </RevealStaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Kitchen & Space Model */}
      <section className="bg-[#FAF8F5] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <SectionHeading
            title="Walk Through a 3D Modular Kitchen"
            subtitle="Orbit the island, open upper storage and pull-out drawers, and compare natural daylight with warm evening task lighting."
          />

          <Interior3DExperience />
        </div>
      </section>

      {/* Interactive Room & Material Reference Explorer */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <SectionHeading
            title="Inside Our Spatial & Finish Planning"
            subtitle="Inspect how cabinetry zoning, task lighting, and room circulation come together across kitchen, living, and bedroom spaces."
          />

          <InteriorHotspotExplorer />
        </div>
      </section>

      {/* Interior Portfolio Showcase */}
      <section className="bg-[#FAF8F5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12">
          <SectionHeading
            title="Interiors & Modular Kitchens"
            subtitle="Explore room layouts, fitted cabinetry, and small commercial upgrades."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {interiorProjects.map((project, idx) => (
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
        heading="Planning a Modular Kitchen or Home Interior?"
        subheading="Tell us your room scope and Coimbatore location to book a consultation."
        preselectedService="interiors"
      />
    </>
  );
}
