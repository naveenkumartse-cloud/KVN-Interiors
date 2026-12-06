import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ImageReveal,
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export function ProjectShowcase() {
  const featured = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 3);
  const lead = featured[0];
  const secondary = featured.slice(1);

  return (
    <section className="bg-[#FAF8F5] py-16 md:py-24">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12 md:space-y-14">
        <SectionHeading
          title="Selected Interiors & uPVC Work"
          subtitle="Explore modular kitchens, living rooms, and daylight window installations tailored for everyday living."
          action={
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] transition-colors"
            >
              <span>View Portfolio</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />

        {lead ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Lead Wide Project */}
            <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col">
              <ImageReveal delayMs={40}>
                <Link
                  href={`/portfolio/${lead.slug}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#F4F5F7]"
                >
                  <Image
                    src={lead.heroImage.src}
                    alt={lead.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </Link>
              </ImageReveal>

              <RevealText
                delayMs={100}
                className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A6500] uppercase tracking-wider">
                    <span>{lead.categoryLabel}</span>
                    <span aria-hidden="true">•</span>
                    <span>{lead.subcategory}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-[#012549] leading-snug">
                    <Link
                      href={`/portfolio/${lead.slug}`}
                      className="hover:text-[#9A6500] transition-colors"
                    >
                      {lead.title}
                    </Link>
                  </h3>
                  <p className="text-[#4B5563] text-base leading-relaxed max-w-[50ch]">
                    {lead.summary}
                  </p>
                </div>

                <Link
                  href={`/portfolio/${lead.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#012549] hover:text-[#9A6500] transition-colors min-h-[44px]"
                >
                  <span>View Project</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </RevealText>
            </article>

            {/* Two Stacked Secondary Projects */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {secondary.map((project, idx) => (
                <RevealStaggerItem
                  key={project.slug}
                  index={idx + 1}
                  stepMs={90}
                  className="flex-1 flex"
                >
                  <article className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex-1 flex flex-col sm:flex-row lg:flex-col">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group relative aspect-[16/10] sm:w-5/12 lg:w-full overflow-hidden bg-[#F4F5F7] shrink-0"
                    >
                      <Image
                        src={project.heroImage.src}
                        alt={project.heroImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </Link>

                    <div className="p-6 flex flex-col justify-between gap-3 flex-1">
                      <div className="space-y-1.5">
                        <span className="text-xs font-medium text-[#9A6500] uppercase tracking-wider">
                          {project.categoryLabel}
                        </span>
                        <h3 className="font-display text-xl md:text-2xl text-[#012549] leading-snug">
                          <Link
                            href={`/portfolio/${project.slug}`}
                            className="hover:text-[#9A6500] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-[#4B5563] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#012549] hover:text-[#9A6500] transition-colors min-h-[40px]"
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
        ) : null}
      </div>
    </section>
  );
}
