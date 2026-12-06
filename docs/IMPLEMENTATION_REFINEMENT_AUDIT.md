# Implementation Refinement Audit — KVN Interiors

**Audit Date:** 2026-12-06  
**Scope:** Focused production refinement addressing the 5 owner review observations across visual storytelling, motion, portfolio details, illustrative label removal, miniature character storytelling, and copy conciseness.

---

## Issue 1 — Production-Grade Scroll Animations & Motion

- **Current Implementation:** `motion` (`^15.0.1`) is installed in `package.json` but unused across `src/`. Only `HeroCarousel.tsx` performs basic opacity/scale slide crossfade, and image cards perform hover zoom.
- **Actual Defect:** Sections, headings, supporting text, and architectural photography appear statically during scrolling without coordinated editorial reveals or narrative connection.
- **Root Cause:** No shared reduced-motion-aware motion system (`MotionProvider`, `RevealText`, `ImageReveal`, `StaggerList`) was built or integrated into the pages.
- **Affected Files:** `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/SectionHeading.tsx`, all homepage sections (`DualShowcase`, `ProjectShowcase`, `ProcessGuideSection`, `TestimonialsBand`, `AboutStoryBand`, `EnquiryCtaBand`), and subpages (`/services`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/[slug]`, `/about`, `/contact`).
- **Requirements Affected:** Section 3 (3.1–3.6) of Refinement Specification.
- **Proposed Correction:** Build a restrained, editorial motion system (`src/components/motion/MotionPrimitives.tsx`) wrapped in `MotionConfig reducedMotion="user"` with non-blocking SSR visibility (never hiding content permanently if JS fails), distinct motion curves for typography, staggered metadata, masked architectural photography reveals, and hairline rule transitions.
- **Dependencies:** `motion` (`15.0.1`), native `prefers-reduced-motion` support.
- **Acceptance Criteria:** Smooth scroll-triggered content and image reveals across pages, zero scroll-jacking, zero layout shifts, full content visibility under `prefers-reduced-motion` and back/forward navigation.

---

## Issue 2 — Portfolio Project Details (`/portfolio` & `/portfolio/[slug]`)

- **Current Implementation:** `src/components/portfolio/PortfolioExplorer.tsx` and `src/app/portfolio/[slug]/page.tsx` exist, powered by `src/data/projects.ts`.
- **Actual Defect:**
  1. Portfolio cards and detail pages are framed as *"Studies"* and *"Concepts"* (`"Spatial Studies"`, `"Residential Kitchen Concept"`, `"Inspect Study Details"`, `"View Study"`) with `"Illustrative Concept Visual"` badges stamped across every photo.
  2. The detail page lacks an interactive visual gallery / lightbox viewer and reads like an AI case-study placeholder rather than an architectural service showcase.
- **Root Cause:** Concept-study framing and floating `ProvenanceTag` labels were applied globally when genuine KVN client handover photography was deferred.
- **Affected Files:** `src/data/projects.ts`, `src/components/home/ProjectShowcase.tsx`, `src/components/portfolio/PortfolioExplorer.tsx`, `src/app/portfolio/page.tsx`, `src/app/portfolio/[slug]/page.tsx`.
- **Requirements Affected:** Section 4 (4.1–4.5) of Refinement Specification.
- **Proposed Correction:**
  - Reframe cards as interactive KVN **Project / Architectural Showcases** with clear `View Project` actions, hover/focus affordances, and full keyboard/touch operability.
  - Keep strict content honesty (zero fabricated client names, budgets, durations, or unverified technical specs) while removing awkward "Concept / Study" terminology.
  - Add an accessible **Interactive Gallery Lightbox (`ProjectGalleryViewer.tsx`)** on `/portfolio/[slug]` supporting keyboard arrows, `Escape`, focus restoration, and multi-image visual exploration, alongside concise verified scope highlights and related items.
- **Dependencies:** Genuine client project photographs and real site handover metadata remain deferred owner assets (tracked in `PRODUCTION_READINESS.md`; no fake project claims introduced).
- **Acceptance Criteria:** Every card navigates cleanly to its `/portfolio/[slug]` route, direct URLs & browser back navigation work, interactive gallery opens/closes cleanly, zero dead-end cards, zero fabricated case study metrics.

---

## Issue 3 — Remove "Illustrative Concept Visual" Presentation

- **Current Implementation:** `src/components/ui/ProvenanceTag.tsx` renders an `"Illustrative Concept Visual"` badge overlay on top-left corners of images across `DualShowcase`, `ProjectShowcase`, `AboutStoryBand`, `PortfolioExplorer`, `PortfolioDetailPage`, `ServicesPage`, `InteriorsPage`, `UpvcWindowsDoorsPage`, and `AboutPage`. Additionally, `StudioDesignerGuide.tsx` prints `"Illustrative 3D character preview"`, `SiteFooter.tsx` includes a concept disclaimer line, and `TestimonialsBand.tsx` displays an "awaiting client sign-off" disclaimer box.
- **Actual Defect:** Stamping `"Illustrative Concept Visual"` and concept-study copy across every surface makes the site look like a generic AI design demonstration rather than a credible business website for KVN Interiors.
- **Root Cause:** Over-aggressive overlay badges and concept-oriented copy added in initial build.
- **Affected Files:** `src/components/ui/ProvenanceTag.tsx` (remove usage/component), `src/components/home/*`, `src/components/portfolio/*`, `src/components/interactive/StudioDesignerGuide.tsx`, `src/components/layout/SiteFooter.tsx`, `src/app/**/page.tsx`.
- **Requirements Affected:** Section 5 of Refinement Specification.
- **Proposed Correction:**
  - Remove `ProvenanceTag` overlays and all `"Illustrative Concept Visual"` / `"Concept"` / `"Illustrative 3D character preview"` labels from user-facing UI.
  - Replace `TestimonialsBand`'s "awaiting sign-off" box with a clean, trustworthy **Studio Promise & Direct Consultation** showcase highlighting verified Coimbatore presence, Monday–Saturday studio access, and integrated Interiors + uPVC coordination (no fake testimonials).
  - Track missing client photography honestly in internal governance docs (`BRAND_ASSETS_AND_MEDIA.md`, `PRODUCTION_READINESS.md`).
- **Dependencies:** Client-supplied photography for future 1:1 drop-in replacement.
- **Acceptance Criteria:** Zero occurrences of `"Illustrative Concept Visual"`, `"Concept Visual"`, or AI-demo disclaimers in rendered DOM; photography stands cleanly as real KVN service storytelling.

---

## Issue 4 — Miniature Character Storytelling (`StudioDesignerGuide.tsx`)

- **Current Implementation:** `src/components/interactive/StudioDesignerGuide.tsx` renders a small static `160x160px` square image (`public/images/designer-guide.jpg`) on a white plinth beside changing text for `Space Planning`, `Modular Kitchen`, and `uPVC Openings`.
- **Actual Defect:** As seen in owner screenshot 2, switching themes only alters the heading/paragraph while the character image stays completely static and isolated on a white/beige square—failing to act as an integrated visual storyteller.
- **Root Cause:** No scene-based environment or animated character staging was built for the three storytelling themes.
- **Affected Files:** `src/components/interactive/StudioDesignerGuide.tsx`, `src/components/home/ProcessGuideSection.tsx`.
- **Requirements Affected:** Section 6 (6.1–6.6) of Refinement Specification.
- **Proposed Correction:**
  - Replace the static cutout card with a full-width, rich interactive **3D Architectural Diorama Stage (`StudioStoryStage.tsx`)** powered by progressive `three` (`ssr: false`) + clean static fallback (`designer-guide.jpg`).
  - Render the approved stylized Indian male designer character (30–35, trimmed beard, side-part hair, warm ivory shirt, charcoal trousers, dark shoes, no accessories) **inside three distinct miniature architectural environments**:
    - **Scene A — Space Planning:** Living room maquette where the character walks/turns along the circulation path and gestures toward the open walkway between sofa, console, and daylight glazing.
    - **Scene B — Modular Kitchen:** L-shaped kitchen & island diorama where the character steps toward the prep island and gestures toward tall pantry storage and work zones.
    - **Scene C — uPVC Openings:** Architectural room wall with sliding/casement uPVC opening where the character faces and points toward the perimeter frame, clear glazing, and lever hardware.
  - Support natural idle motion, gesture transitions on theme/beat selection, optional user-initiated Indian-English voice narration (`Listen Note`), `prefers-reduced-motion`, and clean WebGL-unavailable fallback.
  - **Honest Asset Disclosure:** Explicitly record in docs that a rigged bespoke `.glb` character model with studio skeletal mocap animations remains a deferred asset; the refined Three.js implementation provides real-time articulated miniature staging honestly without claiming external `.glb` mocap completion.
- **Dependencies:** `three@0.175.0`; external rigged `.glb` character model recorded as deferred upgrade asset.
- **Acceptance Criteria:** Switching between Space Planning, Modular Kitchen, and uPVC Openings visibly transforms both the 3D miniature architectural environment and the character's position, orientation, and pointing gesture; narration remains strictly user-initiated; static fallback works gracefully.

---

## Issue 5 — Less Content, More Visual Storytelling

- **Current Implementation:** Several sections stack multi-line explanatory subtitles above 4–5 line card paragraphs and redundant capability blocks (`DualShowcase`, `AboutStoryBand`, `TestimonialsBand`, `ServicesPage`, `InteriorsPage`, `AboutPage`).
- **Actual Defect:** Too much prose competes with architectural imagery; key visual rhythm slows down.
- **Root Cause:** Copy was written defensively/verbosely instead of letting curated photography and crisp 1-line captions carry the message.
- **Affected Files:** `src/data/business.ts`, `src/data/projects.ts`, `src/components/home/*`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/interiors/page.tsx`, `src/app/upvc-windows-doors/page.tsx`.
- **Requirements Affected:** Section 7 & Section 8 & Section 9 of Refinement Specification.
- **Proposed Correction:** Audit and trim redundant copy across every page by ~40–50% while preserving 100% of verified facts (phone, WhatsApp, Coimbatore address, Mon–Sat hours, two service areas, confirmed capabilities). Prioritize strong full-bleed visuals, crisp `Bodoni Moda` headlines, 1-sentence descriptions, and clear CTAs.
- **Acceptance Criteria:** Noticeably cleaner visual-to-text ratio across desktop and mobile, faster scannability, preserved business facts, zero repetitive marketing paragraphs.
