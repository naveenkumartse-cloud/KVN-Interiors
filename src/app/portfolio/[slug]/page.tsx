import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ProjectGalleryViewer } from "@/components/portfolio/ProjectGalleryViewer";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";
import {
  RevealStaggerItem,
  RevealText,
} from "@/components/motion/MotionPrimitives";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
      path: `/portfolio/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PORTFOLIO_PROJECTS.filter(
    (item) => item.slug !== project.slug && item.category === project.category
  ).slice(0, 2);

  return (
    <>
      <article className="bg-[#FFFFFF] py-12 md:py-20 border-b border-[#E2E5EA]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <RevealText className="space-y-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#012549] hover:text-[#9A6500] min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#9A6500]">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">•</span>
              <span>{project.subcategory}</span>
              <span aria-hidden="true">•</span>
              <span>{project.spaceContext}</span>
            </div>

            <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-[#012549] leading-[1.08] tracking-[-0.02em] max-w-3xl">
              {project.title}
            </h1>

            <p className="text-base md:text-lg text-[#4B5563] leading-relaxed max-w-[58ch]">
              {project.summary}
            </p>
          </RevealText>

          {/* Visual-First Interactive Gallery & Fullscreen Lightbox */}
          <ProjectGalleryViewer
            images={project.galleryImages}
            projectTitle={project.title}
          />

          {/* Verified Scope & Overview Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-4">
            <RevealText delayMs={40} className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl md:text-3xl text-[#012549]">
                  Design & Installation Overview
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  {project.narrative}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2E5EA] text-sm">
                <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-4 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A6500]">
                    Service Division
                  </dt>
                  <dd className="font-medium text-[#012549]">
                    {project.categoryLabel}
                  </dd>
                </div>
                <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-4 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A6500]">
                    Primary Focus
                  </dt>
                  <dd className="font-medium text-[#012549]">
                    {project.subcategory}
                  </dd>
                </div>
                <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-4 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A6500]">
                    Space Context
                  </dt>
                  <dd className="font-medium text-[#012549]">
                    {project.spaceContext}
                  </dd>
                </div>
              </dl>
            </RevealText>

            <RevealText
              delayMs={120}
              className="lg:col-span-5 bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-6 md:p-8 space-y-5"
            >
              <h2 className="font-display text-xl text-[#012549]">
                Included Scope
              </h2>
              <ul className="space-y-2.5">
                {project.scopePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#141920]"
                  >
                    <Check
                      className="w-4 h-4 text-[#C68401] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?service=${project.category}`}
                className="group inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
              >
                <span>Enquire About This Service</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </RevealText>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="bg-[#FAF8F5] py-14 md:py-20">
          <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-8">
            <h2 className="font-display text-2xl md:text-3xl text-[#012549]">
              More {project.categoryLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((item, idx) => (
                <RevealStaggerItem key={item.slug} index={idx} stepMs={80}>
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="group bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col sm:flex-row"
                  >
                    <div className="relative aspect-[4/3] sm:w-48 shrink-0 bg-[#F4F5F7]">
                      <Image
                        src={item.heroImage.src}
                        alt={item.heroImage.alt}
                        fill
                        sizes="240px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-center gap-1.5">
                      <span className="text-xs font-medium text-[#9A6500]">
                        {item.subcategory}
                      </span>
                      <h3 className="font-display text-xl text-[#012549] group-hover:text-[#9A6500]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </RevealStaggerItem>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <EnquiryCtaBand preselectedService={project.category} />
    </>
  );
}
