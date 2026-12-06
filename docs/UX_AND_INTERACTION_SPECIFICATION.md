# UX and Interaction Specification — KVN Interiors

## 1. Interactive Components & Behaviour Contracts

### 1.1 Hero Carousel (`HeroCarousel.tsx`)
- **Timing:** Auto-advances every `6000ms` (6 seconds) when not paused.
- **Pause Conditions:** Pauses automatically on mouse hover (`onMouseEnter`), keyboard focus inside the hero region (`onFocusCapture`), explicit user Pause/Play toggle button, or `prefers-reduced-motion: reduce`.
- **Controls:** Previous button, Next button, Pause/Play toggle, and 3 numbered/labelled slide indicator buttons (`min 44x44px` hit target or accessible padded buttons).
- **Touch & Keyboard:** Horizontal touch swipe detection (`> 48px` threshold) + Left/Right Arrow key navigation when focus is on controls.
- **Screen Reader Support:** `role="region"`, `aria-roledescription="carousel"`, `aria-label="Featured KVN Interiors Services"`, non-disruptive `aria-live="off"` during auto-play switching to `aria-live="polite"` on manual user selection.

### 1.2 Portfolio Gallery (`PortfolioExplorer.tsx`)
- **State Continuity:** Filter tabs (`All`, `Home Interiors`, `uPVC Windows & Doors`) reset pagination cleanly to initial page size (`4` items) for the active category without losing filter context on Load More.
- **Load More:** Appends next slice (`+2` items), guarantees unique `slug` keys (zero duplicates), disables/replaces with clear end-of-list status message when `visibleCount >= filtered.length`.
- **Subcategory Pills:** Rendered only for subcategories that have ≥1 project under the selected parent category.

### 1.3 Interactive 3D uPVC Profile Viewer (`UpvcProfileViewer.tsx`)
- **Technology:** Dynamically imported Three.js WebGL canvas (`ssr: false`) with immediate static architectural elevation SVG/diagram fallback while loading or if WebGL is unavailable.
- **Approved Interactions Only:**
  - Drag / touch orbit rotation + keyboard arrow rotation buttons (`Rotate Left`, `Rotate Right`, `Reset View`).
  - Zoom in / zoom out buttons + wheel zoom (bounded min/max distance).
  - Clickable component hotspots (`Outer Frame`, `Multi-Chamber Profile`, `Glazing Unit`, `Multipoint Lock Handle`, `Weather Seal`) displaying verified descriptive explanations (no fabricated U-value/dB numbers, no size/material configurator).

### 1.4 Selective Miniature Designer Guide (`StudioDesignerGuide.tsx`)
- **Visual Spec:** Approved Indian male appearance (~30–35), trimmed beard, side-part hair, ivory shirt, charcoal trousers, no accessories.
- **Behaviour:** Gentle idle breathing/parallax tilt when motion is enabled, clickable architectural tip selector (e.g., Space Planning, Kitchen Ergonomics, uPVC Daylight Framing) with optional synthesized Web Speech / curated concise audio cue **strictly user-initiated** (never auto-playing).

### 1.5 Ambient Audio Controller (`AmbientAudioControl.tsx`)
- **Rule Compliance:** Muted by default (`isPlaying = false`). Zero autoplay.
- **Implementation:** Clean Web Audio API warm acoustic chord pad (original harmonic synthesis, zero unlicensed MP3 dependencies) + subtle optional click feedback, with accessible `Play Studio Ambience` / `Mute Audio` control and volume slider placed cleanly in the floating studio utility bar (bottom-left on desktop, tucked cleanly in footer/utility drawer on mobile so it never blocks CTAs).

### 1.6 Smart Conditional Enquiry Form (`EnquiryForm.tsx`)
- **Conditionality:** Switching `serviceType` smoothly reveals Interiors fields, uPVC fields, or both without wiping already-entered common fields (`name`, `phone`, `email`, `preferredContact`).
- **States:** `idle` → `validating` → `submitting` (button disabled + spinner + `aria-busy="true"`) → `success` (clear reference summary + WhatsApp option) or `error` (actionable message + direct `+91 76039 22493` WhatsApp recovery link).

## 2. Mobile & Touch Ergonomics

- Minimum `44x44px` interactive tap targets with ≥8px spacing.
- `min-h-dvh` used instead of brittle `100vh` to avoid mobile browser bar clipping.
- No hover-only critical information; every interaction has tap & keyboard parity.
