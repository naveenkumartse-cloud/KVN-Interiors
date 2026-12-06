import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHY_CHOOSE_KVN, WORKING_PROCESS } from "@/data/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealStaggerItem } from "@/components/motion/MotionPrimitives";

export function ProcessGuideSection() {
  return (
    <section className="bg-[#012549] text-white py-16 md:py-24">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-14">
        <SectionHeading
          tone="dark"
          title="Why Choose KVN & How We Work"
          subtitle="Four clear steps uniting interior finishing and uPVC installation."
          action={
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 min-h-[44px] px-6 bg-[#FFFFFF] text-[#012549] text-sm font-medium rounded-sm hover:bg-[#FAF8F5] transition-colors"
            >
              <span>Schedule Site Study</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />

        {/* Working Process 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WORKING_PROCESS.map((stage, idx) => (
            <RevealStaggerItem key={stage.step} index={idx} stepMs={70}>
              <div className="border-t border-white/20 pt-5 space-y-2.5 h-full">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#F0B429] tabular-nums">
                  STEP {stage.step}
                </span>
                <h3 className="font-display text-xl md:text-2xl text-white">
                  {stage.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </RevealStaggerItem>
          ))}
        </div>

        {/* Why Choose KVN Pillars */}
        <div className="pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_CHOOSE_KVN.map((pillar, idx) => (
            <RevealStaggerItem key={pillar.title} index={idx} stepMs={60}>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-[#F0B429]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </RevealStaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}
