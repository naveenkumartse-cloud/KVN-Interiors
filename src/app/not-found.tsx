import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The requested page could not be found on the KVN Interiors website.",
};

export default function NotFound() {
  return (
    <section className="bg-[#FAF8F5] py-24 md:py-32">
      <div className="max-w-2xl mx-auto px-5 text-center space-y-6">
        <div aria-hidden="true" className="h-[2px] w-12 bg-[#C68401] mx-auto" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
          Error 404
        </p>
        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] text-[#012549] leading-tight">
          We Could Not Find That Page
        </h1>
        <p className="text-base text-[#4B5563] leading-relaxed">
          The page you requested may have moved or is no longer available. You
          can return to our homepage, browse our showcase studies, or contact our
          Coimbatore studio directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 min-h-[46px] px-6 bg-[#012549] text-white text-sm font-medium rounded-sm hover:bg-[#001B36]"
          >
            <span>Return Home</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center min-h-[46px] px-6 border border-[#012549] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FFFFFF]"
          >
            View Portfolio
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center min-h-[46px] px-6 border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:border-[#012549]"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
