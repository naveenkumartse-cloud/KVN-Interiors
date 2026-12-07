import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Website terms of use, visual showcase disclosures, and consultation terms for KVN Interiors.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="bg-[#FAF8F5] py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-8">
        <SectionHeading
          headingLevel="h1"
          title="Terms of Website Use"
          subtitle="Guidelines governing information presented on the KVN Interiors website."
        />

        <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 md:p-10 space-y-6 text-base text-[#141920] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              1. Informational Purpose & Visuals
            </h2>
            <p className="text-[#4B5563]">
              Content and visual showcases on this website introduce{" "}
              {BUSINESS.name}&apos;s two service areas—Home Interiors & Modular
              Kitchens, and uPVC Windows & Doors / Installation—for
              informational and consultation purposes. Visual scenes are
              architectural planning studies unless explicitly marked as
              completed studio photography.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              2. Project Quotes & Site Measurements
            </h2>
            <p className="text-[#4B5563]">
              Submitting an enquiry form or WhatsApp message initiates a
              consultation only and does not constitute a binding commercial
              contract or price quote. Final scope, materials, measurements, and
              installation timelines are confirmed in writing after site
              assessment.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              3. Brand & Artwork
            </h2>
            <p className="text-[#4B5563]">
              The KVN INTERIOR mark, website copy, and editorial materials
              belong to {BUSINESS.name} and may not be reproduced commercially
              without permission.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E5EA] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="text-sm font-semibold text-[#012549] hover:text-[#9A6500]"
            >
              Return to Homepage →
            </Link>
            <span className="text-xs text-[#4B5563]">Updated December 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
