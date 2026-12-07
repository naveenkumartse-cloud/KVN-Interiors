"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { SITE_MEDIA } from "@/data/media";
import { trackEvent } from "@/lib/analytics";

type HeroThemeId =
  | "home-interiors"
  | "upvc-windows-doors"
  | "customized-solutions";

interface HeroSlide {
  id: HeroThemeId;
  subjectLabel: string;
  headline: string;
  subline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: (typeof SITE_MEDIA)["heroInteriors" | "heroUpvc" | "heroKitchen"];
  mobileObjectPosition: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "home-interiors",
    subjectLabel: "Home Interiors",
    headline: "Spaces Shaped Around How You Live",
    subline:
      "Personalized home interiors, modular kitchens, space planning, and material curation in Coimbatore.",
    primaryCtaLabel: "Book a Consultation",
    primaryCtaHref: "/contact?service=interiors",
    secondaryCtaLabel: "Explore Interiors",
    secondaryCtaHref: "/interiors",
    image: SITE_MEDIA.heroInteriors,
    mobileObjectPosition: "object-[58%_50%]",
  },
  {
    id: "upvc-windows-doors",
    subjectLabel: "uPVC Windows & Doors",
    headline: "Architectural Openings Built for Everyday Calm",
    subline:
      "Clean-lined uPVC sliding doors, casement windows, and precision installation for new homes and replacements.",
    primaryCtaLabel: "Enquire for uPVC",
    primaryCtaHref: "/contact?service=upvc",
    secondaryCtaLabel: "Explore uPVC Systems",
    secondaryCtaHref: "/upvc-windows-doors",
    image: SITE_MEDIA.heroUpvc,
    mobileObjectPosition: "object-[50%_50%]",
  },
  {
    id: "customized-solutions",
    subjectLabel: "Customized Interior Solutions",
    headline: "Modular Kitchens & Thoughtful Renovations",
    subline:
      "From colour selection and furniture guidance to cohesive residential and small commercial spaces.",
    primaryCtaLabel: "Start Your Project",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Explore Portfolio",
    secondaryCtaHref: "/portfolio",
    image: SITE_MEDIA.heroKitchen,
    mobileObjectPosition: "object-[55%_50%]",
  },
] as const;

const AUTOPLAY_INTERVAL_MS = 6000;

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  // Only slide 0 renders eagerly on initial load to protect LCP & mobile bandwidth.
  const [mountedIndices, setMountedIndices] = useState<readonly number[]>([0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [liveMode, setLiveMode] = useState<"off" | "polite">("off");
  const touchStartX = useRef<number | null>(null);

  const ensureMounted = useCallback((idx: number) => {
    setMountedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number, announce = true) => {
      const wrapped = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      ensureMounted(wrapped);
      setLiveMode(announce ? "polite" : "off");
      setActiveIndex(wrapped);
    },
    [ensureMounted]
  );

  const nextSlide = useCallback(
    (announce = true) => goToSlide(activeIndex + 1, announce),
    [activeIndex, goToSlide]
  );

  const prevSlide = useCallback(
    (announce = true) => goToSlide(activeIndex - 1, announce),
    [activeIndex, goToSlide]
  );

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setLiveMode("off");
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setMountedIndices((list) =>
          list.includes(next) ? list : [...list, next]
        );
        return next;
      });
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, isFocused, prefersReducedMotion]);

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  if (!activeSlide) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KVN Interiors Featured Services"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta < 0) nextSlide(true);
          else prevSlide(true);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          nextSlide(true);
        } else if (e.key === "ArrowLeft") {
          prevSlide(true);
        }
      }}
      className="relative w-full min-h-[78dvh] md:min-h-[84dvh] lg:min-h-[88dvh] bg-[#012549] overflow-hidden flex items-end"
    >
      {/* Background Slides (Deferred until active or visited) */}
      {HERO_SLIDES.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        const shouldMount = isCurrent || mountedIndices.includes(idx);
        if (!shouldMount) return null;

        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isCurrent ? "opacity-100 z-0" : "opacity-0 pointer-events-none z-0"
            }`}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover ${slide.mobileObjectPosition} md:object-center transition-transform duration-[6500ms] ease-out ${
                isCurrent && !prefersReducedMotion ? "scale-100" : "scale-[1.03]"
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#012549]/90 via-[#012549]/45 to-[#012549]/15"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#012549]/75 via-[#012549]/25 to-transparent"
            />
          </div>
        );
      })}

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 pt-20 pb-12 md:pb-16 lg:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div
            aria-live={liveMode}
            className="max-w-2xl space-y-5 text-white"
          >
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#F0B429]" />
              <span className="text-xs md:text-sm uppercase tracking-[0.18em] text-[#F0B429] font-medium">
                {activeSlide.subjectLabel}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.025em] text-balance text-white">
              {activeSlide.headline}
            </h1>

            <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-[52ch]">
              {activeSlide.subline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href={activeSlide.primaryCtaHref}
                onClick={() =>
                  trackEvent({
                    name: "cta_click",
                    payload: {
                      location: "hero",
                      label: activeSlide.primaryCtaLabel,
                      destination: activeSlide.primaryCtaHref,
                    },
                  })
                }
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 bg-[#FFFFFF] text-[#012549] font-medium text-sm md:text-[0.9375rem] rounded-sm hover:bg-[#FAF8F5] transition-colors"
              >
                <span>{activeSlide.primaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={activeSlide.secondaryCtaHref}
                className="inline-flex items-center justify-center min-h-[48px] px-7 border border-white/40 bg-[#012549]/35 backdrop-blur-xs text-white font-medium text-sm md:text-[0.9375rem] rounded-sm hover:bg-white/15 transition-colors"
              >
                {activeSlide.secondaryCtaLabel}
              </Link>
            </div>
          </div>

          {/* Right Column: Carousel Controls & Slide Indicators */}
          <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 border-t border-white/15 lg:border-t-0">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose a showcase slide"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Slide ${idx + 1}: ${slide.subjectLabel}`}
                    onClick={() => goToSlide(idx, true)}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-[#F0B429]"
                  >
                    <span
                      className={`block h-[3px] transition-all duration-300 rounded-full ${
                        selected
                          ? "w-8 bg-[#F0B429]"
                          : "w-4 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => prevSlide(true)}
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 bg-[#012549]/50 text-white rounded-sm hover:bg-white/15 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label={
                  isPaused
                    ? "Resume automatic slide transition"
                    : "Pause automatic slide transition"
                }
                aria-pressed={isPaused}
                onClick={() => setIsPaused((p) => !p)}
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 bg-[#012549]/50 text-white rounded-sm hover:bg-white/15 transition-colors"
              >
                {isPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-label="Next slide"
                onClick={() => nextSlide(true)}
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 bg-[#012549]/50 text-white rounded-sm hover:bg-white/15 transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
