# uPVC 3D Experience Specification — KVN Interiors

## 1. Objective
Help homeowners and commercial planners clearly compare **Casement Swing**, **Sliding Sash**, and **Closed Seal** assemblies—understanding frame depth, tracks vs hinges, glazing pockets, perimeter sealing, and handle mechanics without inventing manufacturer millimeter specs or ratings.

## 2. Anatomically Credible 3D Rig (`UpvcProfileViewer.tsx`)

### Mode A: `Closed Seal` & `Casement Swing` Assembly
- **Stationary Outer Frame + Central T-Mullion:** Stepped chamfered perimeter frame (`mullion` dividing fixed left glazing bay from operable right casement bay).
- **Visible Hinge Hardware:** Two brushed metallic top/bottom friction hinges seated cleanly on the right jamb (`x = +1.01`).
- **Continuous Perimeter EPDM Gasket:** Recessed dark charcoal/slate seal band visibly tucked between sash rebate and outer frame seat.
- **Right Hinged Sash + Lever Handle:**
  - In `Closed Seal`: sash is seated flush against perimeter gasket (`rotation.y = 0`), lever points downward (`0 rad`) engaged inside keeper plate.
  - In `Casement Swing`: lever turns `90°` horizontally first/cleanly, and the sash swings smoothly around the visible right hinge axis (`rotation.y = 0.68 rad`) revealing the inner frame rebate and continuous gasket ring.

### Mode B: `Sliding Sash` Twin-Track Assembly
- **Dedicated Dual-Track Frame (`slidingGroup` toggled cleanly with `casementGroup`):**
  - Deeper twin-track sill and head guide rails with visible parallel brushed track runners.
  - **Rear Sash (`z = -0.05`):** Positioned in back track channel with left meeting stile.
  - **Front Sliding Sash (`z = +0.07`):** Positioned cleanly in front track channel with **vertical center interlock overlap** and a **flush architectural sliding pull handle** (zero protruding casement lever arm).
  - **Plausible Linear Motion:** Front sash translates cleanly horizontally along the front sill track (`x = +0.52 -> -0.18`), overlapping the rear sash smoothly without rotation or geometry intersection.

### Mode C: `Profile Geometry` Cutaway View (Illustrative)
- Includes a cleanly framed **illustrative profile corner section** inside the bottom-right corner/overlay of the 3D scene (visible clearly when `Profile Geometry` is active):
  - Multi-chamber uPVC outer wall geometry + internal web dividers + metallic reinforcement core accent + angled glazing bead & weather gasket lip.
  - Explicitly captioned: *"Design concept — exact profile series and glass thickness are confirmed during your Coimbatore site visit."*

## 3. Component Inspection & Camera Framing
- Selecting any of the 5 component tabs (`Outer Frame`, `Profile Geometry`, `Glazing Unit`, `Handle & Locking`, `Perimeter Seal`) highlights the matching 3D geometry group cleanly (with subtle contrasting golden emissive rim + gentle camera angle hint if the user has not locked a manual view), updates the plain-language explanation, and offers a crisp `Clear Highlight` / `Reset` action.
- Multi-point **locking cam pins** seated inside the operable casement edge visibly retract/disengage cleanly when turning the lever handle from `Closed Seal` to `Casement Swing`.
- When studio Sound is enabled by the user, switching opening styles triggers a subtle mechanism-matched acoustic cue (`Closed Seal` latch detent, `Casement Swing` hinge breeze, or `Sliding Sash` rail glide).

## 4. Accessible Opening Animation Control (`Animate Opening` / `Pause`)
- Defaults to **Paused** (calm manual control first).
- Explicit `Animate Opening` / `Pause` button steps gently through `Closed Seal -> Casement Swing -> Sliding Sash` every ~3.4s (zero internal `"Demo"` wording in UI).
- **Mandatory Safety Rules:**
  - Disabled / inactive when `prefers-reduced-motion: reduce` is enabled.
  - Immediately pauses on any manual drag, Rotate/Zoom/Reset click, Opening Mode button click, or Component tab selection.
  - Automatically pauses when viewer leaves viewport (`IntersectionObserver`) or browser tab hides (`visibilitychange`).

## 5. Responsive Framing & Static Fallback
- Narrow containers (`< 480px`) pull default camera distance back slightly (`z = 5.15`) and give the stage `min-h-[340px]` so both top headrail and bottom sill stay unclipped above controls.
- Sibling high-contrast architectural SVG elevation (showing both fixed + swing / sliding annotation) displays immediately before WebGL loads and permanently if WebGL fails or loses context.
