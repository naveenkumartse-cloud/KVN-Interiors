# Modern Design and Engineering Research — KVN Interiors

**Research Date:** 2026-12-07  
**Authoritative Engineering Sources:** Chrome Modern Web Guidance, MDN Web Docs (`CSS_scroll-driven_animations`), `web.dev` Core Web Vitals, W3C WCAG 2.2, Next.js 16 & React 19 documentation, Figma Web Design Trends Resource Library.

## 1. Selected Modern Design & Engineering Practices

| Practice | Source Reference | Business & UX Value for KVN | Performance / Accessibility Implication |
|---|---|---|---|
| **Compositor-Thread Scroll-Driven Animations (`view-timeline` / `animation-range`)** | MDN (`CSS_scroll-driven_animations`) & Chrome Modern Web Guidance | Adds subtle depth & visual rhythm as photography enters the viewport without main-thread scroll listeners | Runs off main thread; strictly wrapped in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)` with `IntersectionObserver` fallback |
| **Core Web Vitals Budget Discipline** | `web.dev/explore/learn-core-web-vitals` | Ensures instant first impression (`LCP <= 2.5s`), snappy button/tab responses (`INP <= 200ms`), and zero page jumping (`CLS <= 0.1`) | Reserve aspect ratios on all images; prioritize Slide 1 only (`priority`); lazy-load below-fold WebGL 3D |
| **Demand-Driven & Visibility-Paused WebGL 3D** | Three.js / WebGL Best Practices | Lets homeowners rotate/zoom uPVC window assemblies & test Sliding vs Casement movement without burning mobile battery or blocking scroll | Render only during interaction/transition, pause via `IntersectionObserver`, handle `webglcontextlost`, cap `devicePixelRatio <= 1.5` on constrained screens, provide crisp SVG fallback |
| **Editorial Image-First Hierarchy & Interactive Hotspots** | Figma Web Design Trends & Architectural Benchmarks | Lets photography answer customer questions (*"What makes a modular kitchen ergonomic?"*) instead of multi-paragraph prose | Keyboard-focusable (`button` hotspots, `aria-expanded` / `aria-pressed`), ≥44×44px touch targets, clean responsive card popover below image on mobile |
| **WCAG 2.2 AA Accessible Interactive Controls** | W3C WCAG 2.2 (`TR/WCAG22`) | Guarantees keyboard & screen-reader usability across Hero Carousel, Portfolio Lightbox, 3D Controls, and Smart Conditional Form | Focus-not-obscured (`scroll-margin-top`), pause controls on carousel, `Escape` & focus restoration on dialogs, ≥4.5:1 text contrast |

## 2. Rejected Practices (Out of Scope / Harmful)

- Continuous 60fps idle WebGL `requestAnimationFrame` loops when nothing is changing.
- Scroll-jacking, unskippable loading screens, or opacity-trapped content waiting on JS.
- Eagerly preloading every carousel image/video on initial mobile page load.
- Generic AI gradients, decorative floating blobs, or cartoon mascots.
