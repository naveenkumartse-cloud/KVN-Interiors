"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Lightweight route transition wrapper keying on pathname for smooth editorial entry.
 */
export function RouteTransitionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="kvn-route-enter">
      {children}
    </div>
  );
}

interface RevealConfig {
  mode: "text" | "image" | "hairline";
  delayMs: number;
  distancePx: number;
  threshold: number;
}

const PRE_ENTRY_MARGIN_PX = 140;

function useScrollRevealRef({
  mode,
  delayMs,
  distancePx,
  threshold,
}: RevealConfig) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const resetStyles = () => {
      el.style.opacity = "";
      el.style.transform = "";
      el.style.clipPath = "";
      el.style.transition = "";
    };

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      resetStyles();
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already inside or within 140px below the fold: keep visible immediately
    if (rect.top <= window.innerHeight + PRE_ENTRY_MARGIN_PX) {
      resetStyles();
      return;
    }

    const clampedDelay = Math.min(Math.max(0, delayMs), 90);

    if (mode === "text") {
      el.style.opacity = "0";
      el.style.transform = `translate3d(0, ${Math.min(distancePx, 14)}px, 0)`;
    } else if (mode === "image") {
      // Never dim photos to nearly invisible (0.72 floor prevents blank cards if transition is mid-flight)
      el.style.opacity = "0.72";
      el.style.clipPath = "inset(3% 0% 0% 0%)";
      el.style.transform = "scale(1.02)";
    } else {
      el.style.transform = "scaleX(0)";
    }

    const show = () => {
      if (mode === "text") {
        el.style.transition = `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms, transform 440ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms`;
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      } else if (mode === "image") {
        el.style.transition = `opacity 480ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms, clip-path 480ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms`;
        el.style.opacity = "1";
        el.style.clipPath = "inset(0% 0% 0% 0%)";
        el.style.transform = "scale(1)";
      } else {
        el.style.transition = `transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${clampedDelay}ms`;
        el.style.transform = "scaleX(1)";
      }
    };

    let revealed = false;
    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      observer.disconnect();
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
      window.requestAnimationFrame(show);
    };

    const checkVisible = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + PRE_ENTRY_MARGIN_PX) {
        triggerReveal();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + PRE_ENTRY_MARGIN_PX
          ) {
            triggerReveal();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: `0px 0px ${PRE_ENTRY_MARGIN_PX}px 0px`,
      }
    );

    observer.observe(el);
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("resize", checkVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
      resetStyles();
    };
  }, [delayMs, distancePx, mode, reducedMotion, threshold]);

  return ref;
}

export function RevealText({
  children,
  delayMs = 0,
  distancePx = 12,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  distancePx?: number;
  className?: string;
}) {
  const ref = useScrollRevealRef({
    mode: "text",
    delayMs,
    distancePx,
    threshold: 0,
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function RevealStaggerItem({
  children,
  index = 0,
  stepMs = 45,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  stepMs?: number;
  className?: string;
}) {
  return (
    <RevealText
      delayMs={Math.min(index, 3) * stepMs}
      distancePx={12}
      className={className}
    >
      {children}
    </RevealText>
  );
}

export function HairlineReveal({
  className = "",
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  const ref = useScrollRevealRef({
    mode: "hairline",
    delayMs: 0,
    distancePx: 0,
    threshold: 0,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transformOrigin: align === "center" ? "center" : "left" }}
      className={`h-[2px] w-12 bg-[#C68401] ${
        align === "center" ? "mx-auto" : ""
      } ${className}`}
    />
  );
}

/**
 * Editorial subtle masked image reveal paired with scroll depth.
 */
export function ImageReveal({
  children,
  delayMs = 20,
  className = "",
  withScrollDepth = true,
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  withScrollDepth?: boolean;
}) {
  const ref = useScrollRevealRef({
    mode: "image",
    delayMs,
    distancePx: 0,
    threshold: 0,
  });

  return (
    <div
      ref={ref}
      className={`${withScrollDepth ? "kvn-scroll-depth" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
