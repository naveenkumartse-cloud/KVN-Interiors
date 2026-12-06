import { describe, expect, it } from "vitest";
import {
  PORTFOLIO_PROJECTS,
  filterProjects,
  getProjectBySlug,
  getSubcategoriesForCategory,
} from "@/data/projects";

describe("portfolio data & filtering", () => {
  it("contains unique slugs with no duplicates", () => {
    const slugs = PORTFOLIO_PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("preserves category boundaries when filtering", () => {
    const upvcOnly = filterProjects("upvc", "all");
    expect(upvcOnly.length).toBeGreaterThan(0);
    expect(upvcOnly.every((p) => p.category === "upvc")).toBe(true);

    const interiorsOnly = filterProjects("interiors", "all");
    expect(interiorsOnly.length).toBeGreaterThan(0);
    expect(interiorsOnly.every((p) => p.category === "interiors")).toBe(true);
  });

  it("returns only subcategories present in the chosen category", () => {
    const upvcSubs = getSubcategoriesForCategory("upvc");
    expect(upvcSubs).not.toContain("Modular Kitchens");
    expect(upvcSubs).toContain("Sliding & Patio Systems");
  });

  it("resolves existing project slugs and returns undefined for unknown slugs", () => {
    const first = PORTFOLIO_PROJECTS[0];
    expect(first).toBeDefined();
    if (first) {
      expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    }
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();
  });
});
