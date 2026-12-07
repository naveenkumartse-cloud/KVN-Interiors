# 3D Realism & Interaction Audit — KVN Interiors

## 1. Existing uPVC 3D Implementation (`UpvcProfileViewer.tsx`)

### What Works
- Dynamic `import("three")` triggered lazily via `IntersectionObserver` (`200px` rootMargin) with clean fallback SVG diagram.
- Visibility pause (`IntersectionObserver` + `document.visibilitychange`), settled-frame `requestAnimationFrame` termination, DPR clamping (`<= 1.5` mobile, `<= 2` desktop), `webglcontextlost` listener, and geometry/material disposal.

### Verified Realism & Interaction Defects
1. **Sliding Sash Mechanism Is Physically Inaccurate (P0):**
   - **Current code:** A single `operableSashPivot` (`BoxGeometry` sashes + protruding casement lever arm) sits in a single-depth frame (`depth = 0.34`) and translates `position.x` (`0.99 -> 0.24`) and `position.z` (`0.06 -> 0.14`) when `"Sliding Sash"` is clicked.
   - **Defect:** Real sliding windows use a deeper **two-track sill/head extrusion** where the rear and front sashes glide inside recessed channels with a **vertical interlock stile** and a **flush D-pull/latch** (not a hinged casement lever arm). Moving a casement sash with a projecting handle visually implies panel collision and confuses customers choosing between **Casement** and **Sliding** formats.
2. **Missing Architectural Hardware & Multi-Chamber Profile Detail (P1):**
   - **Casement hinges absent:** Swinging sash pivots at `x = +0.99` without visible top/bottom friction hinges seated cleanly onto the frame jamb.
   - **`Profile Geometry` tab lacks cutaway structure:** Clicking `"Profile Geometry"` only brightens `chamberMat` uniformly across sash bars, revealing no internal chamber web ribs, reinforcement zone, bead step, or glazing pocket.
3. **Weak Tab Visual Differentiation & Ambiguous Active Styling (P1):**
   - Tabs only tint whole materials slightly (`emissiveIntensity: 0.16`), which can be barely noticeable on `Glazing Unit` or `Profile Geometry`, without gently angling the camera or highlighting the specific element clearly.
   - Clearer visual active state (`aria-selected` border + navy fill vs calm alabaster default, distinct keyboard `:focus-visible` indicator) prevents confusion between focused vs selected tabs.
4. **Missing Optional Autoplay Demo Toggle (P1):**
   - No `Play Demo` / `Pause` control exists for non-technical users who want to watch Closed -> Casement Swing -> Sliding Track glide automatically before dragging manually.
5. **Mobile (`390x844`) Canvas Framing Crop (P1):**
   - Camera `z = 4.5` at narrow `334x300` container width clips the bottom frame bar slightly against the control toolbar.

## 2. Interior Experience Audit (`InteriorHotspotExplorer.tsx`)
- Current explorer (`Kitchen Zoning`, `Living & Dining Flow`) works reliably on desktop and mobile (`0px` overflow) with accurate pins (`63%, 66%` walkway and `39%, 49%` fluted oak media wall).
- **Opportunities for Meaningful Customer Understanding:**
  - Eliminate duplicate `/interiors` top-page visual (`heroKitchen` reused right under Hero).
  - Add a **3rd genuine interior zone** (`Bedroom & Wardrobe Planning` using existing `portfolio-bedroom.jpg`) and a **Material & Lighting Direction** comparison selector (`Warm Oak & Soft Alabaster` vs `Smoked Walnut & Warm Brass`, framed strictly as illustrative guidance) + an expandable **Planning Decision Note** tying spatial zoning directly to Coimbatore lifestyle needs and `/contact?service=interiors`.
