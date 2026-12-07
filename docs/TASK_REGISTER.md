# Task Register — KVN Interiors

| ID | Phase | Task | Status | Notes |
|---|---|---|---|---|
| **T-01** | Phase 0 | Workspace, build, and existing code audit (`IMPLEMENTATION_AUDIT.md`) | Done | Inspected routes, assets, build configs, and gaps |
| **T-02** | Phase 1 | Browser research on 5 Coimbatore competitors (`LOCAL_MARKET_AND_COMPETITOR_RESEARCH.md`) | Done | `anandnivash`, `woodpurpleinteriors`, `designcafe`, `elbuild`, `cmfabindia` inspected |
| **T-03** | Phase 1 | Author `MODERN_DESIGN_RESEARCH.md` (MDN, Chrome, web.dev, WCAG 2.2, Figma) | Done | Grounded engineering decisions |
| **T-04** | Phase 2–3 | Complete strategy, 3D, motion, interaction, and traceability suite | Done | Reconciled in `docs/` |
| **T-05** | Phase 4–6 | Optimize `HeroCarousel` slide loading (deferred mounting of Slides 2 & 3) | Done | Only Slide 1 mounts eagerly; Slides 2 & 3 mount upon activation |
| **T-06** | Phase 5–6 | Build `InteriorHotspotExplorer` on `/interiors` (accessible room & kitchen exploration) | Done | Kitchen & Living scenes; pin 01/02 alignment verified in browser |
| **T-07** | Phase 6 | Upgrade `UpvcProfileViewer` (`Closed Seal` / `Casement Swing` / `Sliding Sash`, lazy WebGL, visibility pause, settled rAF stop, `webglcontextlost` fallback, DPR cap) | Done | Strictly follows `3D_EXPERIENCE_SPECIFICATION.md`; 5 interactive parts |
| **T-08** | Phase 7–8 | Expand unit/integration tests (`tests/unit/seo-and-explorer.test.ts`) + run `typecheck`, `lint`, `vitest`, `next build` | Done | 5 test files / 26 tests passed; `.next` build succeeded (`exit 0`) |
| **T-09** | Phase 9–11 | Multi-viewport Browser QA (`375`, `390`, `768`, `1024`, `1440`) + remediate scroll-reveal & pin alignment | Done | Fixed scroll-pass reveal in `MotionPrimitives.tsx` & re-verified live |
| **T-10** | Phase 12–13 | Final Production Readiness & Evidence Report | Done | `READY WITH DISCLOSED LIMITATIONS` |
| **T-11** | Audit Cycle | Reproduce blank left card (`ProjectShowcase`), upgrade uPVC twin-track sliding/casement/cutaway/Animate Opening + 3-scene `InteriorHotspotExplorer`, fix `/about` 3×2 grid & portaled Lightbox, and complete 6-viewport independent audit | Done | 28/28 `vitest` + `.next` build + 6-viewport live verification + post-fix recheck passed |
| **T-12** | Interior 3D & Audio Cycle | Diagnose silent `-59 dBFS` audio (`StudioAudioEngine` + cabinet/window cues), build genuine interactive Three.js `Interior3DExperience` (hinged cabinets, sliding drawers, daylight/evening lighting, tour), scrub artificial wording (`"Illustrative planning guide"`, `"Play Demo"`), add locking cams to uPVC, verify 30/30 tests & 6-viewport QA | Done | `READY WITH DISCLOSED LIMITATIONS`; `FINAL_IMPLEMENTATION_REPORT.md` delivered |
