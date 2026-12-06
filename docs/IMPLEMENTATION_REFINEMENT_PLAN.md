# Implementation Refinement Plan — KVN Interiors

## Phase Breakdown & Dependencies

### Workstream 1 — Motion System (`src/components/motion/MotionPrimitives.tsx`)
- Wrap app root in `<MotionConfig reducedMotion="user">` inside a tiny Client `MotionProvider` without turning `layout.tsx` into a Client Component.
- Implement:
  - `RevealSection` / `RevealItem`: gentle `opacity` + subtle `y` (`16px`) reveal with `viewport={{ once: true, amount: 0.12 }}`. Guarantee visible fallback under `prefers-reduced-motion` and immediate visibility if JS/IO fails (use safe initial-mount hydration guard so SSR HTML renders cleanly).
  - `RevealHeading`: masked line-rise / crisp editorial reveal for `Bodoni Moda` display headings.
  - `ImageReveal`: masked architectural reveal (`clipPath` / subtle `scale(1.04) -> scale(1)`) preserving composition without distortion.
  - `HairlineRule`: animated gold accent line (`scaleX: 0 -> 1`, `origin-left`).
- **Timing Spec:** Duration `0.55s–0.75s`, Easing `[0.22, 1, 0.36, 1]`, Stagger `0.07s`, Reveal distance `16px`.

### Workstream 2 — Remove Illustrative Concept Presentation
- Delete `ProvenanceTag` overlays across all pages and components.
- Clean `SiteFooter.tsx` copyright bar (remove `"Illustrative architectural concept imagery..."` line).
- Transform `TestimonialsBand.tsx` into `StudioTrustBand.tsx` (retaining the 8-section rhythm with verified Coimbatore studio commitments and direct studio consultation CTAs—no fake quotes, no "awaiting sign-off" placeholder copy).

### Workstream 3 — Portfolio Detail & Gallery Experience
- Update `src/data/projects.ts` to clean architectural showcase titles and verified scope descriptions (removing `"Concept"` / `"Study"` phrasing while avoiding any invented client names, locations, budgets, or specs).
- Update `ProjectShowcase.tsx` and `PortfolioExplorer.tsx` with clear `"View Project"` CTAs and clean interactive cards.
- Build `src/components/portfolio/ProjectGalleryViewer.tsx` (accessible interactive lightbox/gallery with thumbnail strip, keyboard navigation `Esc`/`Left`/`Right`, and focus restoration) inside `/portfolio/[slug]`.

### Workstream 4 — Miniature Character Storytelling (`StudioDesignerGuide.tsx`)
- Build an integrated Three.js **3D Architectural Diorama + Articulated Designer Character** inside `StudioDesignerGuide.tsx` (lazy-loaded dynamically when scrolled near or on mount, with instant static image fallback `designer-guide.jpg`).
- Build 3 distinct miniature scenes:
  1. `Space Planning`: Living room maquette with sofa, coffee table, oak credenza, and open circulation path; character walks/turns and points along the clear walkway.
  2. `Modular Kitchen`: L-shaped kitchen cabinetry, tall pantry tower, stone island, and brass tap; character steps and gestures toward prep & storage zones.
  3. `uPVC Openings`: Architectural exterior wall with sliding/casement uPVC frame, clear glazing panes, and brass lever handle; character turns and points to frame & glazing components.
- Add beat/focus step indicators inside each scene + optional user-initiated Indian-English narration (`Listen Note`).

### Workstream 5 — Copy Conciseness & Visual Refinement Across All Pages
- Audit and tighten copy across `business.ts`, `DualShowcase`, `AboutStoryBand`, `ProcessGuideSection`, `EnquiryCtaBand`, `/services`, `/interiors`, `/upvc-windows-doors`, `/about`, `/portfolio`, and `/contact`.
- Maintain strict visual-first hierarchy: Photography -> Display Headline -> 1 concise line -> Interactive / Scope detail -> CTA.

### Workstream 6 — Testing, Browser Review, Independent Audit & Remediation
- Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
- Add unit tests for updated `projects.ts` and motion/gallery logic if applicable.
- Verify live rendered pages in browser across `1440x900`, `768x1024`, and `390x844`, inspecting scroll reveals, image transitions, portfolio detail navigation & lightbox, character scene transitions, mobile layout, and reduced-motion compliance.
- Remediate any findings and author `docs/IMPLEMENTATION_REFINEMENT_REPORT.md`.
