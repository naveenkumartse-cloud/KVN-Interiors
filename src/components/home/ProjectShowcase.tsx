import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealStaggerItem } from "@/components/motion/MotionPrimitives";

export function ProjectShowcase() {
  const featured = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 3);
  const lead = featured[0];
  const secondary = featured.slice(1);

  return (
    <section className="bg-[#FAF8F5] py-16 md:py-24">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-12 md:space-y-14">
        <SectionHeading
          title="Selected Interiors & uPVC Work"
          subtitle="Explore modular kitchens, living rooms, and daylight window installations planned for everyday living."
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Lead Wide Project — atomic reveal & balanced scope details eliminate blank card space */}
            <RevealStaggerItem index={0} className="lg:col-span-7">
              <article className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col">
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

                <div className="p-6 md:p-8 space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A6500] uppercase tracking-wider">
                      <span>{lead.categoryLabel}</span>
                      <span aria-hidden="true">•</span>
                      <span>{lead.subcategory}</span>
                      <span aria-hidden="true">•</span>
                      <span className="text-[#4B5563] normal-case tracking-normal">
                        {lead.spaceContext}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl text-[#012549] leading-snug">
                      <Link
                        href={`/portfolio/${lead.slug}`}
                        className="hover:text-[#9A6500] transition-colors"
                      >
                        {lead.title}
                      </Link>
                    </h3>

                    <p className="text-[#4B5563] text-base leading-relaxed max-w-[54ch]">
                      {lead.summary}
                    </p>
                  </div>

                  {/* Key Planning Focus — uses verified project scopePoints cleanly */}
                  <div className="pt-4 border-t border-[#E2E5EA] space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#012549]">
                      Key Design & Execution Focus
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                      {lead.scopePoints.slice(0, 4).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-[#4B5563]"
                        >
                          <Check
                            className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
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
                  </div>
                </div>
              </article>
            </RevealStaggerItem>

            {/* Two Stacked Secondary Projects */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {secondary.map((project, idx) => (
                <RevealStaggerItem
                  key={project.slug}
                  index={idx + 1}
                  stepMs={60}
                >
                  <article className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col sm:flex-row lg:flex-col">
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
