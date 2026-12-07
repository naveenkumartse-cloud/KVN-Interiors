# Motion Design System — KVN Interiors

## 1. Editorial Motion Language
Motion across **KVN Interiors** follows three calm architectural principles:
1. **Reveals Never Block Reading:** Elements trigger `140px` before entering the viewport (`rootMargin: "0px 0px 140px 0px"`, `threshold: 0`), maintain photo visibility (`opacity >= 0.72`), and group card media with copy so sections never render as blank voids.
2. **Smooth 3D Damping Over Snapping:**
   - **Interiors 3D (`Interior3DExperience.tsx`):** `OrbitControls` with inertial damping (`0.06`), eased camera target & position interpolation between architectural zones, articulated hinged doors (`rotation.y`), drawer slides (`position.z`), and smooth light intensity blending between `Daylight Flow` and `Evening Warmth`.
   - **uPVC 3D (`UpvcProfileViewer.tsx`):** Eased rotational arc for hinged `Casement Swing`, linear track glide for `Sliding Sash`, lever rotation (`0 -> 90°`), synchronized locking cams, and scaled cutaway inspection.
3. **Consent, Visibility & Accessibility First:**
   - All automated tours/animations (`HeroCarousel`, `Interior3DExperience`, `UpvcProfileViewer`) pause on manual interaction, leave-viewport (`IntersectionObserver`), `document.hidden`, and disable automatic sequences when `prefers-reduced-motion: reduce` is active.
   - Zero scroll-jacking; normal vertical scrolling stays native and responsive.
