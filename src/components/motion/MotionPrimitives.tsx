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
    if (rect.top <= window.innerHeight * 0.94) {
      resetStyles();
      return;
    }

    if (mode === "text") {
      el.style.opacity = "0";
      el.style.transform = `translate3d(0, ${distancePx}px, 0)`;
    } else if (mode === "image") {
      el.style.opacity = "0.08";
      el.style.clipPath = "inset(6% 0% 0% 0%)";
      el.style.transform = "scale(1.035)";
    } else {
      el.style.transform = "scaleX(0)";
    }

    const show = () => {
      if (mode === "text") {
        el.style.transition = `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      } else if (mode === "image") {
        el.style.transition = `opacity 820ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, clip-path 820ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 850ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
        el.style.opacity = "1";
        el.style.clipPath = "inset(0% 0% 0% 0%)";
        el.style.transform = "scale(1)";
      } else {
        el.style.transition = `transform 720ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
        el.style.transform = "scaleX(1)";
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.requestAnimationFrame(show);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      resetStyles();
    };
  }, [delayMs, distancePx, mode, reducedMotion, threshold]);

  return ref;
}

export function RevealText({
  children,
  delayMs = 0,
  distancePx = 16,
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
    threshold: 0.1,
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
  stepMs = 75,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  stepMs?: number;
  className?: string;
}) {
  return (
    <RevealText
      delayMs={Math.min(index, 6) * stepMs}
      distancePx={18}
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
    threshold: 0.1,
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
 * Editorial masked image reveal + native scroll-driven subtle architectural depth.
 */
export function ImageReveal({
  children,
  delayMs = 60,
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
    threshold: 0.12,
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
