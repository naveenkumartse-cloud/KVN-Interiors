"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  filterProjects,
  getSubcategoriesForCategory,
  type ProjectCategory,
  type ProjectSubcategory,
} from "@/data/projects";
import { trackEvent } from "@/lib/analytics";

const INITIAL_VISIBLE = 4;
const LOAD_STEP = 2;

export function PortfolioExplorer() {
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const [subcategory, setSubcategory] = useState<"all" | ProjectSubcategory>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const availableSubcategories = useMemo(
    () => getSubcategoriesForCategory(category),
    [category]
  );

  const filteredProjects = useMemo(
    () => filterProjects(category, subcategory),
    [category, subcategory]
  );

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  const hasMore = visibleProjects.length < filteredProjects.length;

  const handleCategoryChange = (nextCategory: "all" | ProjectCategory) => {
    setCategory(nextCategory);
    setSubcategory("all");
    setVisibleCount(INITIAL_VISIBLE);
    trackEvent({
      name: "portfolio_engage",
      payload: { action: "filter", category: nextCategory },
    });
  };

  const handleSubcategoryChange = (nextSub: "all" | ProjectSubcategory) => {
    setSubcategory(nextSub);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + LOAD_STEP);
    trackEvent({
      name: "portfolio_engage",
      payload: { action: "load_more", category },
    });
  };

  return (
    <div className="space-y-10">
      {/* Category & Subcategory Filter Controls */}
      <div className="space-y-4 border-b border-[#E2E5EA] pb-6">
        <div
          role="tablist"
          aria-label="Filter portfolio by service division"
          className="flex flex-wrap gap-2.5"
        >
          {(
            [
              { id: "all", label: "All Projects" },
              { id: "interiors", label: "Home Interiors & Modular Kitchen" },
              { id: "upvc", label: "uPVC Windows & Doors" },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(tab.id)}
                className={`min-h-[44px] px-5 text-sm font-medium rounded-sm border transition-colors ${
                  active
                    ? "bg-[#012549] text-white border-[#012549]"
                    : "bg-[#FFFFFF] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {availableSubcategories.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#4B5563] mr-1">
              Focus:
            </span>
            <button
              type="button"
              onClick={() => handleSubcategoryChange("all")}
              aria-pressed={subcategory === "all"}
              className={`min-h-[38px] px-3.5 text-xs font-medium rounded-sm border transition-colors ${
                subcategory === "all"
                  ? "bg-[#FAF8F5] text-[#012549] border-[#C68401]"
                  : "bg-[#FFFFFF] text-[#4B5563] border-[#E2E5EA] hover:text-[#012549]"
              }`}
            >
              All Areas
            </button>
            {availableSubcategories.map((sub) => {
              const active = subcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSubcategoryChange(sub)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-3.5 text-xs font-medium rounded-sm border transition-colors ${
                    active
                      ? "bg-[#FAF8F5] text-[#012549] border-[#C68401]"
                      : "bg-[#FFFFFF] text-[#4B5563] border-[#E2E5EA] hover:text-[#012549]"
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Editorial Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
          >
            <div>
              <Link
                href={`/portfolio/${project.slug}`}
                onClick={() =>
                  trackEvent({
                    name: "portfolio_engage",
                    payload: {
                      action: "view_project",
                      category: project.category,
                      slug: project.slug,
                    },
                  })
                }
                className="group relative block aspect-[16/10] overflow-hidden bg-[#F4F5F7]"
              >
                <Image
                  src={project.heroImage.src}
                  alt={project.heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="p-6 md:p-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A6500] uppercase tracking-wider">
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">•</span>
                  <span>{project.subcategory}</span>
                </div>

                <h2 className="font-display text-2xl md:text-[1.75rem] text-[#012549] leading-snug">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="hover:text-[#9A6500] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm md:text-base text-[#4B5563] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="px-6 md:px-8 pb-6 md:pb-8 pt-3 border-t border-[#F4F5F7] flex items-center justify-between">
              <span className="text-xs text-[#4B5563]">{project.spaceContext}</span>
              <Link
                href={`/portfolio/${project.slug}`}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#012549] hover:text-[#9A6500] min-h-[44px]"
              >
                <span>View Project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination & End State */}
      <div className="pt-4 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-[#4B5563] tabular-nums">
          Showing {visibleProjects.length} of {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>

        {hasMore ? (
          <button
            type="button"
            onClick={handleLoadMore}
            className="min-h-[48px] px-8 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36] transition-colors"
          >
            Load More Projects
          </button>
        ) : (
          <p className="text-xs uppercase tracking-[0.14em] text-[#9A6500] font-medium pt-1">
            All projects in this category are displayed
          </p>
        )}
      </div>
    </div>
  );
}
