# Visual QA Report — KVN Interiors

## 1. Audited Live Environments & Viewports
- **Primary Comprehensive QA:** `http://127.0.0.1:3019` across 6 viewports (`375x812`, `430x932`, `768x1024`, `1024x768`, `1440x900`, `1600x900`).
- **Routes Audited:** `/`, `/services`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/warm-oak-modular-kitchen-study`, `/about`, `/contact`, `/privacy`, `/terms`, `/non-existent-route-audit` (404).

## 2. Observed Telemetry & Verification Matrix
- **Console Errors:** `0` across all routes and viewports.
- **Uncaught `pageerror`s:** `0` across all routes and viewports.
- **Unexpected Failed / `>= 400` Network Requests:** `0` (excluding Next.js aborted `_rsc` prefetches and intentional `404` / `503` checks).
- **Horizontal Overflow (`scrollWidth > innerWidth`):** `0px` across all 6 viewports (`375x812` to `1600x900`).

| Experience / Feature | Status | Observed Evidence |
|---|---|---|
| Global Studio Sound Controls (`AmbientAudioControl` + `StudioAudioEngine`) | **PASS** | Starts muted (`aria-pressed="false"`, `data-audio-state="muted"`); click unlocks `AudioContext` (`data-audio-state="running"`) with slider visible (`0.65`); persists across navigation (`/ -> /interiors -> /upvc-windows-doors`); syncs desktop header and `375x812` mobile drawer. *(Hardware speaker waveform requires physical speakers/owner check — disclosed below.)* |
| `/interiors` Interactive 3D Kitchen Space (`Interior3DExperience`) | **PASS** | Three.js WebGL `<canvas>` (`680x430` desktop, `687x360` tablet, `318x320` mobile) renders oak cabinetry/island, hinged matte upper doors, pull-out drawers, and right uPVC window; all 4 zone tabs animate camera & doors/drawers; `Daylight` / `Evening Warmth` shifts LED/warm lighting (`final_step_48.png`); `Guided Tour` & `Reset View` verified. |
| Artificial Wording Removal | **PASS** | `0` occurrences of `"Illustrative planning guide"`, `"select numbered points"`, `"Play Demo"`, `"Pause Demo"`, or `"Illustrative 3D"` on `/interiors` and `/upvc-windows-doors`. Replaced cleanly with `"Explore key layout and storage decisions"`, `"Animate Opening"`, and `"Design concept model"`. |
| `/upvc-windows-doors` 3D Window Assembly (`UpvcProfileViewer`) | **PASS** | WebGL `<canvas>` (`680x362` desktop, `318x310` mobile), `Closed Seal` (flush latch + engaged cams), `Casement Swing` (hinged arc + handle + cams), twin-track `Sliding Sash` (parallel tracks + lateral bypass + flush pull), 5 anatomy tabs (`Internal Profile Structure` cutaway), and `Animate Opening` / `Pause`. |
| Core Layout, `/about` 3×2 Grid & Portal Lightbox | **PASS** | Verified across `/` `ProjectShowcase`, `/services` comparison, `/about` 3×2 capabilities grid, `/portfolio` filters/Load More, `/portfolio/[slug]` portal Lightbox (`Next`/`Escape`/`Close`), `/contact` mobile form-first, footer bar clearance, and `/404`. |

## 3. Disclosed Verification Constraints
- **Speaker Output Check:** Chromium browser automation cannot listen through OS audio output hardware; `AudioContext` running state, unlocked user gesture flow, synced UI/mute controls, and mathematical non-zero `-16 dBFS` gain ceiling (`studio-audio.ts` unit test) were verified programmatically. Physical speaker verification across two browsers rests on manual playback check.
- **Programmatic `PerformanceObserver` CWV Telemetry:** Host sandbox disallows `page.evaluate()`, so exact numeric `LCP`/`CLS` numbers were not queried via JS; HTTP `200` loads and visual stability were verified directly.
