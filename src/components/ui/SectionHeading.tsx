import type { ReactNode } from "react";
import {
  HairlineReveal,
  RevealText,
} from "@/components/motion/MotionPrimitives";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  headingLevel?: "h1" | "h2";
  action?: ReactNode;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  tone = "light",
  headingLevel = "h2",
  action,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const HeadingTag = headingLevel;

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center"
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "space-y-3" : "space-y-3 max-w-xl"}>
        <HairlineReveal align={align} />

        <RevealText delayMs={60} distancePx={14}>
          <HeadingTag
            className={`font-display text-balance tracking-[-0.02em] leading-[1.08] ${
              headingLevel === "h1"
                ? "text-[clamp(2.25rem,4.4vw,4rem)]"
                : "text-[clamp(1.85rem,3.2vw,2.85rem)]"
            } ${isDark ? "text-white" : "text-[#012549]"}`}
          >
            {title}
          </HeadingTag>
        </RevealText>

        {subtitle ? (
          <RevealText delayMs={130} distancePx={12}>
            <p
              className={`text-base md:text-[1.0625rem] leading-relaxed max-w-[54ch] ${
                isDark ? "text-white/80" : "text-[#4B5563]"
              }`}
            >
              {subtitle}
            </p>
          </RevealText>
        ) : null}
      </div>
      {action ? (
        <RevealText delayMs={150} distancePx={10} className="shrink-0">
          {action}
        </RevealText>
      ) : null}
    </div>
  );
}
