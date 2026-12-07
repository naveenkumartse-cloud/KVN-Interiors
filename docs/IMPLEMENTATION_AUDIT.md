# Implementation Audit — KVN Interiors (Production Refinement Cycle)

**Inspection Date:** 2026-12-07  
**Workspace:** `d:\Naveen\KVN Interiors & UPVC Doors` (`NO_GIT` locally; mirrored on `main`)  
**Stack Baseline:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript strict (`5.8.3`), Tailwind CSS `4.3.5`, `lucide-react` (`1.88.0`), `motion` (`15.0.1`), `three` (`0.175.0`), `resend` (`6.42.0`), `zod` (`3.24.2`), `vitest` (`3.1.3`).

## 1. Current Routes & Components Inspected

- **Routes (`src/app/`):** `/`, `/about`, `/services`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/[slug]`, `/contact`, `/privacy`, `/terms`, `/not-found`, `/robots.txt`, `/sitemap.xml`, `/api/enquiry`.
- **Brand Assets (`public/brand/`):** Preserved `kvn-logo-full.jpg` (`1024x341`) and compact header crop `kvn-logo-header.png` (`935x215`). Sampled colors verified: `#012549` (Navy), `#C68401` (Gold), `#FFFFFF` (White).
- **Photography (`public/images/`):** 12 architectural interior, modular kitchen, studio materiality, and uPVC window/door images. Zero cartoon/character images present (`designer-guide.jpg` and cartoon 3D components were removed per explicit owner directive `"Remove the Catroons In All Place"`).

## 2. Targeted Audit Findings (Against Master Prompt)

| Area | Current Implementation | Gap / Optimization Opportunity | Action Planned |
|---|---|---|---|
| **Hero Carousel (`HeroCarousel.tsx`)** | 3-slide carousel with 6s autoplay, hover/focus pause, touch swipe, prev/next & indicators | Renders all 3 `<Image>` slide nodes simultaneously on mount; can be made leaner so slide 1 prioritizes LCP while slides 2–3 hydrate lazily/on demand | Render active slide + preload adjacent/visited slides cleanly without eager heavy decode of all slides on initial mobile load |
| **Interior Visual Exploration (`/interiors`)** | Hero -> 5 capabilities -> portfolio cards -> CTA | Lacks an interactive room/kitchen exploration experience (Spec §6.1.B) | Add `InteriorHotspotExplorer.tsx`: keyboard & touch-accessible architectural hotspot explorer over `hero-kitchen.jpg` and `portfolio-living.jpg` (zero invented specs or configurator) |
| **uPVC 3D Viewer (`UpvcProfileViewer.tsx`)** | Three.js 3D window assembly with component tabs and rotate/zoom/reset + SVG fallback | 1) Runs continuous 60fps `requestAnimationFrame` even when idle or scrolled off-screen (violates §7.3 *avoid continuous rendering when nothing changes / pause when not visible*). 2) Lacks interactive **Opening Style demonstration** (`Sliding Sash` vs `Casement Swing` vs `Fixed Frame`) showing how openings actually operate (§6.1.C). 3) Missing `webglcontextlost` recovery handler & explicit device pixel-ratio cap (`<= 1.5` on mobile) | Upgrade to demand-driven settled rendering + `IntersectionObserver` visibility pause + `webglcontextlost` fallback + interactive Sliding/Casement/Fixed opening-operation animation (zero fabricated brands/ratings) |
| **Core Web Vitals & Motion (`MotionPrimitives.tsx`)** | `MotionConfig` + `IntersectionObserver` + CSS `view-timeline` | Unmeasured CWV (`LCP`, `INP`, `CLS`) and `motion` (`15.0.1`) installed in `package.json` while `MotionPrimitives` uses `MotionConfig` + DOM `IntersectionObserver` | Measure actual LCP, CLS, and DOM interaction responsiveness in headless browser during Phase 9, and ensure `UpvcProfileViewer` mounts WebGL lazily via `IntersectionObserver` / interaction |
| **Local Market Differentiation** | Verified Coimbatore address, phone, WhatsApp, working hours | Missing formal browser-verified `LOCAL_MARKET_AND_COMPETITOR_RESEARCH.md` & full 21-document governance set | Complete Phase 1 browser research & reconcile all 21 `docs/` artifacts |
