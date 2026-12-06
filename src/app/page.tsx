import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { DualShowcase } from "@/components/home/DualShowcase";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import { ProcessGuideSection } from "@/components/home/ProcessGuideSection";
import { TestimonialsBand } from "@/components/home/TestimonialsBand";
import { AboutStoryBand } from "@/components/home/AboutStoryBand";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Interiors, Modular Kitchens & uPVC Windows in Coimbatore",
  description:
    "KVN Interiors in Coimbatore offers personalized home interiors, modular kitchens, space planning, renovations, and uPVC windows and doors installation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <DualShowcase />
      <ProjectShowcase />
      <ProcessGuideSection />
      <TestimonialsBand />
      <AboutStoryBand />
      <EnquiryCtaBand />
    </>
  );
}
