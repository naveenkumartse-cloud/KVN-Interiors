# Interaction Strategy — KVN Interiors

Every interaction on the website must justify itself across all eight evaluation questions below.

## 1. Hero Cinematic Carousel (`HeroCarousel.tsx`)
1. **Customer question answered:** Does KVN Interiors cover both Home Interiors and uPVC Windows/Doors?
2. **Visitor learns:** Three core pillars (Home Interiors, uPVC Windows & Doors, Customized Interior Solutions) within seconds.
3. **Why interaction beats static image:** Allows one full-screen editorial frame to introduce both primary service pillars cleanly without stacking three huge heroes vertically.
4. **Simplest usable implementation:** Accessible CSS cross-fade carousel with active-slide priority + lazy slide loading (`next/image`).
5. **Mobile behavior:** Full-bleed responsive crop (`object-[58%_50%]`), touch swipe (`> 48px`), stacked CTAs, `44×44px` controls.
6. **Reduced motion:** Disables auto-advance (`6000ms` timer off) and removes scale transitions.
7. **Fallback:** Deep Navy (`#012549`) architectural background if image fails; controls remain 100% functional.
8. **Conversion impact:** Directly pairs each slide with a tailored pre-filled CTA (`/contact?service=interiors`, `/contact?service=upvc`).

## 2. Interior & Kitchen Visual Hotspot Explorer (`InteriorHotspotExplorer.tsx` on `/interiors`)
1. **Customer question answered:** How do modular kitchen zoning and living-room space planning solve everyday storage and circulation challenges?
2. **Visitor learns:** Practical architectural relationships (tall pantry towers vs. island prep zones, handleless upper storage, recessed task lighting, natural wood-stone pairing, and unobstructed living walkways) tied to visible elements in real room scenes.
3. **Why interaction beats static image:** Selecting numbered architectural pins over the room photograph connects visual aesthetics directly to practical spatial intent without walls of prose.
4. **Simplest usable implementation:** Pure React + semantic `<button>` hotspots positioned by percentage over `next/image` (`hero-kitchen.jpg` / `portfolio-living.jpg`) with a synced detail panel below/beside.
5. **Mobile behavior:** Scene switcher tabs + crisp numbered hotspot pills (`>=44×44px` tap targets) directly underneath/on frame with zero overflowing popovers.
6. **Reduced motion:** Instant panel switch without bouncy transitions.
7. **Fallback:** Full list of visible room highlights remains accessible via keyboard tab order and screen readers even without mouse hover.
8. **Conversion impact:** Bridges inspiration directly to `"Plan Your Home Interiors"` (`/contact?service=interiors`).

## 3. uPVC 3D Opening & Component Explorer (`UpvcProfileViewer.tsx` on `/upvc-windows-doors`)
1. **Customer question answered:** How do sliding vs. casement uPVC openings work, and what physical parts make up an installed frame?
2. **Visitor learns:** Visual difference between **Sliding Sash** glide, **Casement** outward swing, and **Fixed Glazing**, plus the role of the outer frame, internal chamber geometry, glazing unit, lever handle, and perimeter seal—without invented brand names or ratings.
3. **Why interaction beats static image:** Rotating the frame and toggling Sliding vs. Casement opening motion clarifies depth, sash clearance, and hardware operation immediately.
4. **Simplest usable implementation:** Dynamically loaded (`ssr: false`, `IntersectionObserver` triggered) Three.js scene with demand-driven rendering, rotate/zoom/reset buttons, opening-mode toggle, and component tabs.
5. **Mobile behavior:** Touch drag + `44px` accessible rotate/zoom/reset controls; capped `devicePixelRatio <= 1.5`.
6. **Reduced motion:** Instant target pose transitions; zero continuous motion.
7. **Fallback:** Immediate static architectural SVG window elevation renders before WebGL initializes or if WebGL / `webglcontextlost` occurs.
8. **Conversion impact:** Reduces measurement uncertainty before clicking `"Enquire for uPVC Installation"`.

## 4. Portfolio Gallery & Lightbox (`PortfolioExplorer.tsx` & `ProjectGalleryViewer.tsx`)
1. **Customer question answered:** Can I inspect both interior and uPVC visuals up close?
2. **Visitor learns:** Category separation (`Home Interiors` vs `uPVC Windows & Doors`), scope points, and full-screen photographic detail.
3. **Why interaction beats static image:** Category/focus filters + Load More keep initial payload fast; Lightbox enables distraction-free inspection.
4. **Simplest usable implementation:** Client filter state + accessible `role="dialog"` Lightbox with keyboard arrows & `Escape`.
5. **Mobile behavior:** Full-width responsive cards + full-screen touch-friendly Lightbox.
6. **Reduced motion:** Instant frame switching.
7. **Fallback:** Standard navigation to `/portfolio/[slug]` works even if Lightbox isn't triggered.
8. **Conversion impact:** Tailored `"Enquire About This Service"` CTA on every detail page.

## 5. Smart Conditional Enquiry Form (`EnquiryForm.tsx` on `/contact`)
1. **Customer question answered:** What details do KVN need for an Interiors vs. uPVC measurement or quote?
2. **Visitor learns:** Exact minimal fields needed for their project type without wading through irrelevant questions.
3. **Why interaction beats static image:** Conditional disclosure reduces friction vs. bloated generic forms.
4. **Simplest usable implementation:** React state + Zod shared client/server validation + `POST /api/enquiry` + Resend + WhatsApp fallback.
5. **Mobile behavior:** `type="tel"`, full-width tap targets, inline errors.
6. **Reduced motion:** Instant conditional section mount.
7. **Fallback:** Honest HTTP `503` alert offers one-tap prefilled WhatsApp (`+91 76039 22493`) if email delivery is unconfigured.
8. **Conversion impact:** Primary conversion mechanism.
