import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { EnquiryCtaBand } from "@/components/home/EnquiryCtaBand";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio — Home Interiors & uPVC Projects",
  description:
    "Explore KVN Interiors showcases across modular kitchens, residential living spaces, small commercial renovations, and uPVC windows and doors.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[#FAF8F5] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          <SectionHeading
            headingLevel="h1"
            title="Interiors & uPVC Portfolio"
            subtitle="Filter our modular kitchens, living spaces, small commercial interiors, and uPVC window and door installations."
          />

          <PortfolioExplorer />
        </div>
      </section>

      <EnquiryCtaBand />
    </>
  );
}
