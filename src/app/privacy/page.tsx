import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How KVN Interiors handles enquiry details submitted through our website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="bg-[#FAF8F5] py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-8">
        <SectionHeading
          headingLevel="h1"
          title="Privacy Policy"
          subtitle="Clear, straightforward terms on how your enquiry information is handled."
        />

        <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm p-6 md:p-10 space-y-6 text-base text-[#141920] leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              1. Information We Collect
            </h2>
            <p className="text-[#4B5563]">
              When you submit an enquiry through our website, we collect only
              the details you voluntarily provide—such as your name, phone
              number, optional email address, preferred contact method, project
              location, and project description—so we can respond to your
              interior design or uPVC windows and doors request.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              2. How Your Details Are Used
            </h2>
            <p className="text-[#4B5563]">
              Enquiry details are transmitted strictly to KVN Interiors&apos;
              enquiry email destination via our server-side mail provider
              (Resend) and are used solely to discuss your project, arrange a
              consultation, or follow up via your preferred contact channel. We
              do not sell, rent, or share your personal details with third-party
              marketers.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              3. Cookies & Tracking
            </h2>
            <p className="text-[#4B5563]">
              This website does not install third-party advertising trackers or
              marketing cookies. If you initiate a chat via WhatsApp or open
              Google Maps directions, those external services operate under
              their respective privacy policies.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[#012549]">
              4. Contact Regarding Your Data
            </h2>
            <p className="text-[#4B5563]">
              To request updates or deletion of enquiry correspondence, contact{" "}
              {BUSINESS.name} at{" "}
              <a
                href={BUSINESS.phoneHref}
                className="text-[#012549] font-medium underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{" "}
              or visit {BUSINESS.address.full}.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E5EA] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/contact"
              className="text-sm font-semibold text-[#012549] hover:text-[#9A6500]"
            >
              Return to Contact & Enquiry →
            </Link>
            <span className="text-xs text-[#4B5563]">Updated December 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
