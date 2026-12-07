# Motion System Specification — KVN Interiors

## 1. Core Principles

- Motion communicates **hierarchy, continuity, and interactive state**—never spectacle or scroll-jacking.
- **Compositor-Only Properties:** Animate strictly `transform`, `opacity`, and `clip-path`. Zero layout-thrashing animations (`width`, `height`, `top`, `left`).
- **Zero Trapped Content:** SSR HTML renders at full `opacity: 1`; below-the-fold reveals arm strictly after client hydration and reveal once cleanly on intersection, ensuring full readability even if JS fails.
- **`prefers-reduced-motion`:** Both CSS (`globals.css`) and JS (`MotionConfig reducedMotion="user"` + `usePrefersReducedMotion()`) disable non-essential movement immediately.

## 2. Motion Categories & Timing Tokens

| Category | Mechanism | Duration / Range | Easing | Implementation |
|---|---|---|---|---|
| **Route Continuity** | CSS `@keyframes kvn-page-enter` | `380ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `RouteTransitionShell` in `MotionPrimitives.tsx` |
| **Native Scroll-Driven Image Depth** | CSS `@supports (animation-timeline: view())` | `entry 0% cover 45%` (`scale 1.06 → 1`) | `linear` (scroll-bound) | `.kvn-scroll-depth` in `globals.css` |
| **Section Heading & Hairline** | `IntersectionObserver` | `680–720ms` (`scaleX 0 → 1`, `y 14 → 0`) | `cubic-bezier(0.22, 1, 0.36, 1)` | `HairlineReveal` & `RevealText` in `SectionHeading.tsx` |
| **Staggered Lists & Grids** | `IntersectionObserver` | `680ms`, `55–75ms` step | `cubic-bezier(0.22, 1, 0.36, 1)` | `RevealStaggerItem` |
| **Editorial Image Clip Reveal** | `IntersectionObserver` | `820–850ms` (`inset(6% 0 0 0) → 0`) | `cubic-bezier(0.22, 1, 0.36, 1)` | `ImageReveal` |
| **Hero Carousel Crossfade** | React state + CSS opacity/scale | `700ms` fade / `6000ms` interval | `ease-out` | `HeroCarousel.tsx` (pauses on hover/focus/toggle/reduced-motion) |
| **3D Sash & Camera Transitions** | Demand-driven `rAF` lerp | Settles in `~450ms`, then stops | Exponential ease-out | `UpvcProfileViewer.tsx` |
