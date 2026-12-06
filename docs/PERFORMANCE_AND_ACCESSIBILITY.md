# Performance and Accessibility — KVN Interiors

## 1. Performance Engineering Targets

- **Server-First Architecture:** Static/Server rendering for all content routes; minimal client hydration footprint.
- **Image Pipeline:**
  - Use `next/image` with explicit `width`/`height` or `fill` + aspect-ratio containers to guarantee `CLS < 0.05`.
  - Hero Slide 1 marked `priority` and `fetchPriority="high"` for optimal LCP; below-the-fold images lazy-loaded automatically.
  - Responsive `sizes` attributes tailored to mobile (`100vw`), split showcases (`50vw`), and portfolio grids.
- **Font Optimization:** `next/font/google` for `Bodoni Moda` and `Hanken Grotesk` with `display: 'swap'` and preconnected self-hosted delivery by Next.js.
- **Progressive 3D Loading:** `three` and WebGL canvas loaded dynamically (`next/dynamic` with `ssr: false`) strictly on `/upvc-windows-doors` (and/or when scrolled near), never delaying initial page hydration or homepage LCP.

## 2. Accessibility Specification (Target: WCAG 2.2 AA)

1. **Keyboard & Focus Management:**
   - Skip-to-main-content link (`#main-content`) visible on focus at top of page.
   - Visible high-contrast `:focus-visible` ring (`2px solid #C68401` + `2px` offset) across all links, buttons, tabs, carousel controls, and inputs.
   - Mobile drawer traps/manages focus cleanly, closes on `Escape`, and locks background scroll while open.
   - Sticky header / mobile bar must never obscure focused elements (`scroll-margin-top` set on anchor targets).
2. **Colour Contrast:**
   - Body ink `#141920` on `#FAF8F5` / `#FFFFFF`: `> 15:1`.
   - Muted slate `#4B5563` on `#FAF8F5`: `> 6.8:1`.
   - Light text `#FFFFFF` / `#FAF8F5` on Navy `#012549`: `> 14:1`.
   - Gold text accents darkened to `#9A6500` on light surfaces (`> 4.7:1`) and light warm gold `#F0B429` when text appears on `#012549` (`> 8:1`). Decorative gold rules `#C68401` used strictly non-textually on light surfaces.
3. **Carousel & Dynamic Controls:**
   - Hero carousel supports Play/Pause toggle, Previous/Next buttons, 3 direct indicators, keyboard arrows, and auto-pause on hover/focus.
   - `prefers-reduced-motion: reduce` disables carousel auto-advance, smooth transforms, and character idle loops immediately.
4. **Forms & Validation:**
   - Explicit `<label htmlFor>` bindings, `aria-invalid`, `aria-describedby` linking to inline error messages, and `role="status"` / `aria-live="polite"` submission announcements.
5. **Touch Targets:** Minimum `44x44px` hit areas on mobile nav triggers, carousel controls, filter pills, and form buttons.
