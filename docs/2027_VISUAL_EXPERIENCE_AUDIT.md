# 2027 Visual Experience Audit — KVN Interiors

**Audit Date:** 2026-12-06  
**Objective:** Evaluate the current implementation against the **KVN Interiors — 2027 Digital Experience** specification before executing Phase F upgrades.

## 1. Current Baseline Assessment

### Strengths Already Present
- Standalone Next.js `16.5.0` App Router + React `19.3.1` + TypeScript strict + Tailwind CSS `4.3.5` foundation.
- Official `KVN INTERIOR` artwork preserved cleanly in `SiteHeader` and `SiteFooter` with extracted Navy (`#012549`) and Gold (`#C68401`) palette tokens and `Bodoni Moda` + `Hanken Grotesk` typography.
- Zero `"Illustrative Concept Visual"` badges or generic concept disclaimers remaining in rendered UI.
- Functional `/portfolio/[slug]` routes with interactive `ProjectGalleryViewer` fullscreen lightbox and working `/contact` smart conditional enquiry form (`/api/enquiry` + Resend).
- Existing `StudioDesignerGuide.tsx` (3-scene Three.js architectural diorama) and `UpvcProfileViewer.tsx` (3D window assembly) run cleanly with zero console errors.

### Identified Gaps Against 2027 Experience Spec

| Gap Area | Current State | Defect / Gap | Root Cause | Required Correction |
|---|---|---|---|---|
| **Hero Character Integration & Opening** | `HeroCarousel.tsx` renders photography + text + controls only | The miniature designer does not participate in the opening hero scene | Character existed only inside `ProcessGuideSection` | Integrate a lightweight progressive 3D miniature designer stage (`HeroDesignerStage.tsx`) synced to the 3 hero themes (`Home Interiors`, `uPVC Windows & Doors`, `Customized Interior Solutions`) |
| **Storytelling Placement Across Pages** | Miniature 3D storyteller appears only on `/` inside `ProcessGuideSection` | Dedicated `/interiors`, `/upvc-windows-doors`, and `/contact` pages lack their mapped contextual character scenes / transitions (Spec §7) | `StudioDesignerGuide` was hardcoded to `"space"` and mounted only on `/` | Parameterize `StudioDesignerGuide` (`allowedScenes`, `initialScene`) and place dedicated scene experiences on `/interiors` (Space Planning + Modular Kitchen), `/upvc-windows-doors` (uPVC Openings), and a subtle transition cue on `/contact` (while keeping `/portfolio` character-free) |
| **Native Scroll-Driven CSS & Scrollytelling** | `MotionPrimitives.tsx` relies solely on `IntersectionObserver` entry reveals | Missing browser-native CSS `view-timeline` / `animation-range` compositor depth, subtle parallax, and smooth route/section continuity (Spec §3 & §8) | CSS `@supports (animation-timeline: view())` rules were not authored | Add GPU-compositor native scroll-driven CSS classes (`@supports (animation-timeline: view())`) for subtle editorial image depth and entry progression alongside `IntersectionObserver` fallback and clean route entry transitions |
| **Connected Scrollytelling Flow** | Homepage sections read sequentially but without explicit narrative pacing cues or sticky desktop story framing | Process & Design Approach section lacks editorial sticky framing while scrolling across steps | Standard grid layout used without sticky scrollytelling progression | Upgrade `ProcessGuideSection` with sticky desktop editorial framing on the 3D miniature diorama alongside the 4-step journey and bridge to Portfolio |
| **Media & Art Direction Documentation** | Basic `BRAND_ASSETS_AND_MEDIA.md` exists | Missing full 13-attribute 2027 Image & Media Art Direction specification (Spec §9) and formal Character Storyboard (Spec §6) | Initial docs predate the 2027 storytelling expansion | Author `BUSINESS_VISUAL_NARRATIVE.md`, `CHARACTER_STORYBOARD.md`, and `PAGE_VISUAL_AND_CONVERSION_MAP.md` |
