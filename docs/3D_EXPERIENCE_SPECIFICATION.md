# 3D Experience Specification — KVN Interiors

## 1. Strategic Scope & Priorities

Per Section 7 of the specification, 3D is applied **selectively for business utility**, never as floating decorative shapes or cartoon characters:
1. **Priority 1 (Implemented & Enhanced):** **uPVC Product Demonstration (`UpvcProfileViewer.tsx`)** on `/upvc-windows-doors`.
2. **Priority 2 (Educational Architectural Visuals):** **Interior & Kitchen Visual Hotspot Explorer (`InteriorHotspotExplorer.tsx`)** on `/interiors` (photograph-led with interactive spatial callouts—zero heavy 3D bloat and zero cartoon figures).
3. **Priority 3 (Deferred Optional Asset):** External `.glb` CAD models of specific KVN window/door profiles or genuine project room scans, documented below until supplied by the client.

## 2. uPVC 3D Viewer Architecture (`UpvcProfileViewer.tsx`)

- **Allowed Interactions Only:**
  - Orbit rotate (pointer drag + accessible `Rotate Left` / `Rotate Right` buttons).
  - Bounded zoom (`min 2.9`, `max 6.0` via `Zoom In` / `Zoom Out` buttons — no wheel scroll hijacking on page scroll!).
  - `Reset` view button.
  - **Opening Style Switcher (New):** `Casement Swing` (demonstrates outward hinged sash rotation), `Sliding Sash` (demonstrates horizontal track glide), and `Closed Seal` (flush aligned view) — answering *"What is the difference between opening styles?"* directly.
  - **Component Inspector Tabs:** `Outer Frame`, `Profile Geometry`, `Glazing Unit`, `Handle & Locking`, `Perimeter Seal` (highlighting active geometry gently via material emissive/tint cue while displaying verified descriptive copy only — zero fabricated brand/thermal/dB claims, zero colour/size configurator).
- **Engineering & Performance Constraints (§7.3):**
  - **Lazy Mounting:** `IntersectionObserver` defers Three.js dynamic `import("three")` until the viewer approaches the viewport (`rootMargin: "200px"`), keeping initial page load & LCP completely unblocked.
  - **Demand-Driven Rendering:** Renders frames **only** while camera/model/sash interpolation is settling (`needsRender` epsilon check) or during active pointer drag—eliminating continuous 60fps idle GPU drain!
  - **Visibility Pause:** Stops `requestAnimationFrame` immediately when scrolled out of view (`IntersectionObserver`) or when tab visibility is hidden.
  - **Constrained Device Pixel Ratio:** Caps `Math.min(window.devicePixelRatio || 1, 1.5)` on narrow/mobile screens (`< 768px`) and `<= 2` on desktop.
  - **GPU Disposal & Context Loss:** Disposes all geometries, materials, and `WebGLRenderer` cleanly on unmount; handles `webglcontextlost` by falling back seamlessly to the crisp static architectural SVG elevation (`<svg>` sibling container).
  - **Reduced Motion:** Snaps sash/camera transitions immediately (`lerp = 1`) with zero continuous interpolation.

## 3. Deferred External 3D Assets

- **Required Format When Client Supplies Real Profile Models:** Draco-compressed `.glb` (`<= 500 KB`), centered origin, real-world meters, baked AO/neutral studio PBR materials, named child nodes matching component tabs.
