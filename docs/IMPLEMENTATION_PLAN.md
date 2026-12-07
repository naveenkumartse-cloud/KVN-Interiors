# Implementation Plan — Full Studio Audio, Interior 3D, uPVC & Copy Refinement

## Execution Workstreams
1. **Workstream A — Studio Sound Engine & Synced Header Controls (`src/lib/studio-audio.ts`, `AmbientAudioControl.tsx`):**
   - Replace silent `-59 dBFS` `AmbientAudioControl` implementation with shared `StudioAudioEngine` singleton (`default muted`, explicit click unlock via `ctx.resume()`, comfortable audible `-20 dBFS` acoustic bed + warm architectural breeze noise, `document.hidden` pause, synchronized state across header & drawer).
   - Provide refined tactile sound methods: `playCabinetGlide()`, `playWindowAction(mode)`, and `playUiDetent()`.
2. **Workstream B — Genuine Interior 3D Architectural Experience (`src/components/interactive/Interior3DExperience.tsx`, `src/app/interiors/page.tsx`):**
   - Build interactive Three.js **Modular Kitchen & Living Island Model** using real damped `OrbitControls`, clamped floor/wall polar limits, **Daylight Flow** vs **Evening Warmth** lighting states, **animating overhead cabinet doors & soft-close lower drawers**, pivoted **courtyard uPVC casement bay**, optional **Guided Tour**, responsive `Reset View`, WebGL context-loss / static fallback, and tactile sound integration.
3. **Workstream C — uPVC 3D Refinement & Artificial Wording Scrub (`UpvcProfileViewer.tsx`, `InteriorHotspotExplorer.tsx`):**
   - Remove `"Illustrative planning guide — select numbered points"`, `"Play Demo"` / `"Pause Demo"`, `"Illustrative 3D Window Assembly"`, and internal-sounding labels across visible copy.
   - Add animated **multi-point locking cam detail** on the casement stile + integrate `playWindowAction(mode)`.
4. **Workstream D — Verification, Unit/Integration Tests, 6-Viewport Browser QA, Audio Check & Independent Audit:**
   - Add automated Vitest tests for `StudioAudioEngine` state/gain/mute safety and `Interior3DExperience` zone invariants.
   - Verify build, console/network errors, audio state, 3D animations, and responsive fit across small mobile (`375x812`) to wide desktop (`1600x900`), then deliver `docs/FINAL_IMPLEMENTATION_REPORT.md`.
