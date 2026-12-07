# Interior 3D Experience Specification — KVN Interiors

## 1. Objective
Provide a genuine interactive 3D architectural **Modular Kitchen & Living Island Model** on `/interiors` that helps homeowners understand room zoning, cabinet accessibility, concealed lighting, and daylight uPVC window placement.

## 2. Three.js Architectural Scene (`src/components/interactive/Interior3DExperience.tsx`)

### 2.1 Modeled Space & Proportions
- **Floor & Walls:** Warm travertine stone slab base (`#ECE6DC`) and soft matte alabaster L-walls (`#FAF8F5`) casting clean architectural corner contact shadows.
- **Modular Cabinetry & Pantry Tower (`cabinetDoorsGroup`, `drawerGroup`):**
  - Matte alabaster upper storage wall units with real hinged door pivots (`upperDoorsPivot`) opening cleanly (`rotation.y`) when inspecting **Upper Storage & Cabinetry**.
  - Warm oak base cabinetry (`#B8834E`) with an articulated **soft-close lower drawer & tall pull-out pantry panel** gliding forward smoothly along Z (`position.z`) when inspecting **Base Prep & Pull-Out Storage**.
- **Central Breakfast & Prep Island:** Chamfered light veined stone countertop overhanging oak plinth cabinetry, minimalist counter stools, recessed induction hob, and brushed brass faucet silhouette.
- **Courtyard Daylight uPVC Window (`windowSashPivot`):** Right-wall two-panel uPVC casement window overlooking daylight fill, opening slightly (`rotation.y`) when inspecting **Daylight Window & Flow**.

### 2.2 Lighting States (`Daylight Flow` vs `Evening Warmth`)
- **`Daylight Flow`:** High natural sun key light + sky rim illumination pouring across the stone island through the uPVC bay.
- **`Evening Warmth`:** Calm dimmed ambient room lighting paired with warm **2700K under-cabinet LED task glow** + island overhead warm downlight.

### 2.3 Camera Navigation & Controls
- Real `OrbitControls` (`three/examples/jsm/controls/OrbitControls.js`) with `enableDamping = true`, `dampingFactor = 0.06`, `minDistance = 3.2`, `maxDistance = 8.2`, `maxPolarAngle = Math.PI / 2 - 0.08`, and restrained panning so camera never clips beneath floor or outside walls.
- **4 Selectable Zones:** `Room Overview`, `Upper Storage & Cabinetry`, `Island & Pull-Out Drawers`, `Daylight Window & Lighting`.
- **Optional Guided Tour (`Guided Tour` / `Pause`):** Starts paused (`false`); when activated, smoothly glides camera between architectural zones; disabled under `prefers-reduced-motion`, pauses when hidden/off-screen, and stops immediately on pointer drag or zone click.
- **Acoustic Reinforcement:** Plays subtle wooden/cabinet slide cue when Studio Sound is explicitly enabled.
- **Fallback:** Renders static architectural image/summary if WebGL is disabled or context is lost.
