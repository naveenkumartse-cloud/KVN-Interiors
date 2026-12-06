# 2027 Design Research — KVN Interiors

## 1. Research Sources Investigated

1. **Squarespace Circle Design Trends (2026–2027):** *Scrollytelling & Editorial "Spread" / "Archival Index"* (`pros.squarespace.com/blog/design-trends`)
2. **Figma Web Design Trends Resource Library:** *Scrollytelling flows, 3D spatial layers, expressive kinetic typography* (`figma.com/resource-library/web-design-trends`)
3. **Chrome Modern Web Guidance:** *Compositor-thread Scroll-Driven Animations (`view-timeline` & `animation-range`)* (`developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects`)

## 2. Adopted Trends & Strategic Rationale for KVN Interiors

| Trend / Pattern | Source | Customer Problem Solved | Application to KVN Interiors | Accessibility & Performance Notes |
|---|---|---|---|---|
| **Editorial "Spread" & Asymmetric Pacing** | Squarespace Circle | Prevents catalog fatigue; communicates warmth, proportion, and luxury craft visually | Full-bleed hero openings, asymmetric `DualShowcase` & `ProjectShowcase`, generous `#FAF8F5` / `#FFFFFF` whitespace | Zero extra JS; CSS grid + `next/image` responsive sizing |
| **Sticky Scrollytelling Stage** | Squarespace Circle & Figma | Helps homeowners connect abstract design advice ("Space Planning", "Kitchen Zoning") directly to how the studio works | Sticky right-column 3D miniature stage in `ProcessGuideSection` paired with scrolling 4-step workflow | Falls back cleanly to stacked vertical layout on mobile (`< lg`) |
| **Native CSS Scroll-Driven Animations (`view-timeline` + `animation-range`)** | Chrome Modern Web Guidance | Delivers silky 60fps depth and editorial progression without main-thread scroll-listener jank or heavy JS | Feature-detected `@supports (animation-timeline: view())` subtle architectural image scale/depth (`kvn-scroll-depth`) + `IntersectionObserver` fallback | Guarded by `@media (prefers-reduced-motion: no-preference)`; unsupported browsers render static crisp imagery cleanly |
| **Selective 3D Dioramas & Component Explorers** | Figma Web Trends | Turns invisible concepts (circulation, kitchen work triangle, uPVC multi-chamber geometry) into tangible spatial understanding | Three.js `HeroDesignerStage`, `StudioDesignerGuide` (3 scenes), and `UpvcProfileViewer` | Dynamically loaded (`ssr: false`), bounded frame loop, immediate static image/SVG fallbacks |
| **Expressive Editorial Serif + Grotesk Micro-Typography** | Figma & Editorial Architecture | Establishes trustworthy architectural authority without noisy ornament | `Bodoni Moda` large headlines + `Hanken Grotesk` crisp UI & tabular contact data | `next/font/google` self-hosted swap; ≥4.5:1 contrast |

## 3. Explicitly Rejected Trends

- **Scroll-Jacking / Hijacked Wheel Physics:** Degrades usability, accessibility, and mobile responsiveness.
- **Floating Persistent Mascots Following Every Scroll:** Distracts from photography and conversion CTAs.
- **Heavy Full-Screen Unskippable WebGL Scenes:** Delays First Contentful Paint and bloats mobile bundles.
- **Neon / Violet Gradients, Excessive Glassmorphism, or Decorative Blobs:** Conflicts with KVN's warm luxury Navy, Gold, and White identity.
- **Fake Urgency, Fabricated Counters, or Stock Testimonials:** Violates KVN brand honesty rules.
