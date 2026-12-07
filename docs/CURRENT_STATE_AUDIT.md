# Current State Audit — KVN Interiors (Reproduced Live Evidence)

**Audit Target:** Live `http://127.0.0.1:3016` across `1440x900` (desktop), `768x1024` (tablet), and `390x844` (mobile), plus full source inspection.

## 1. Reproduction of Owner-Supplied Screenshots

### 1.1 Homepage / Project Card Blank Area (`ProjectShowcase.tsx` & `MotionPrimitives.tsx`) — **P0 Defect**
- **Observed Reproduction:**
  1. Below-the-fold sections wrapped in `RevealText`, `RevealStaggerItem`, and `ImageReveal` start invisible (`opacity: 0` or `opacity: 0.08; clip-path: inset(6% 0% 0%)`), leaving `main.innerText` on `/` at `182/3789` chars pre-scroll.
  2. When scrolling `ProjectShowcase` partially into view (`50px–200px` inside viewport) or scrolling at `768x1024` tablet width, card images and card bodies desynchronize (`ImageReveal` uses `threshold: 0.12, delayMs: 40` while `RevealText` below uses `threshold: 0.1, delayMs: 100`), rendering an image above a completely blank white card body or rendering the dark-navy `ProcessGuideSection` heading/button invisible while `STEP 01` fades in.
  3. On `1440x900` desktop, `ProjectShowcase` places `lg:col-span-7` (`Warm Oak & Quartz Modular Kitchen`) beside 2 stacked cards (`lg:col-span-5`), stretching the left card to `1095.78px` tall and using `justify-between`—creating **`~400px` of blank white dead space** between the summary and the `"View Project"` link.
- **Root Cause:** Independent IntersectionObserver triggers (`opacity: 0` / `0.08`, `-32px` bottom inset margin) gating tall containers + stretched flex column with `justify-between` over sparse text.

### 1.2 uPVC 3D Viewer (`UpvcProfileViewer.tsx`) — **P1 Realism & Interaction Defect**
- **Observed Reproduction:**
  1. **`Sliding Sash` mode fakes sliding:** Reuses the single casement sash (including its protruding brass lever arm) and slides it laterally across a single-track frame with zero dual track, sill rails, or interlock stile.
  2. **Minimal component coupling:** Clicking `Profile Geometry`, `Glazing Unit`, or `Handle & Locking` updates text without exposing multi-chamber section geometry, hinges/interlock hardware details, or clear camera framing.
  3. **No Play/Pause demo control:** No optional user-controlled automatic demonstration toggle.
  4. **Tab Focus / Active Styling Ambiguity & Mobile Clipping:** `300px`-tall mobile canvas clips the bottom sill frame at `390x844`; `:focus-visible` outline vs active button fill can confuse active state perception when switching modes/tabs.

## 2. Site-Wide Structural Gaps Summary
- **Fixed Mobile Bar Overlap:** `MobileActionBar` (`fixed bottom-0`) covers the bottom copyright line of `SiteFooter` at full scroll on `390x844` and `768x1024`.
- **`/services` Thin Comparison:** Linked as `"Compare Services"` from `/`, yet lacks any side-by-side comparison or coordination guidance.
- **`/about` Orphan Grid & Repetition:** 7 capability cards in `lg:grid-cols-3` leave 2 empty columns in row 3; repeats process steps identically from `/`.
- **`/interiors` Image Duplication:** Hero uses `hero-kitchen.jpg` and `InteriorHotspotExplorer` defaults to the exact same `hero-kitchen.jpg`.
- **`/portfolio/[slug]` Thin Case & Redundant Hero Thumb:** Reuses hero photo as thumbnail #1 alongside 1 image and lacks structured planning takeaways.
- **`/privacy`, `/terms`, `/404` Polish:** Grammar (`KVN Interiors's`), brand consistency (`KVN INTERIOR` mark vs `KVN Interiors`), missing `"View Portfolio"` CTA and 404 `<title>`.
