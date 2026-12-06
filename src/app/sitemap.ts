import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/interiors",
    "/upvc-windows-doors",
    "/portfolio",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map(
    (project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticEntries, ...projectEntries];
}
