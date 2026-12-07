# Page Visual and Conversion Map — KVN Interiors

Every page and primary section maps across all 15 required dimensions below.

## 1. Homepage (`/`) — 8-Section Matrix

### 1.1 Hero Carousel (`HeroCarousel.tsx`)
- **Customer question:** What does KVN Interiors do, and does it serve my home or uPVC needs?
- **Business message:** Home Interiors, uPVC Windows & Doors, and Customized Interior Solutions crafted in Coimbatore.
- **Intended understanding:** Immediate clarity on both divisions + direct consultation or service exploration path.
- **Visual asset:** `hero-interiors.jpg` (Slide 1), `hero-upvc.jpg` (Slide 2), `hero-kitchen.jpg` (Slide 3).
- **Image crop & responsive:** Full-bleed `100vw`; mobile `object-[58%_50%]` / `55%_50%`; only Slide 1 marked `priority`, Slides 2–3 rendered/loaded lazily on visit or adjacency.
- **Interaction:** 6s auto-advance, pause on hover/focus/toggle, prev/next, 3 indicators, touch swipe, Left/Right arrows.
- **Motion:** 700ms crossfade + gentle `1.03 → 1` scale settle (disabled under `prefers-reduced-motion`).
- **3D requirement:** None (keeps Hero LCP fast and uncluttered).
- **Supporting copy:** Subject eyebrow, `Bodoni Moda` H1, concise 1-sentence subline.
- **CTA:** `Book a Consultation` (`/contact?service=...`) + `Explore Interiors` / `Explore uPVC Systems` / `Explore Portfolio`.
- **Mobile adaptation:** Stacked full-width `48px` buttons, `78dvh` height, `44×44px` controls.
- **Accessibility:** `role="region"`, `aria-roledescription="carousel"`, Pause button, keyboard focus pause, `>=7:1` scrim contrast.
- **Performance impact:** Single eager hero image (`hero-interiors.jpg`); zero blocking 3D/JS.
- **Fallback:** Solid `#012549` ground; slides 100% navigable without autoplay.
- **Acceptance criteria:** LCP <= 2.5s target, zero CLS, all controls keyboard & touch accessible.

### 1.2 Dual Service Showcase (`DualShowcase.tsx`)
- **Customer question:** How do Interiors and uPVC differ, and what capabilities are included?
- **Business message:** Two specialized disciplines coordinated under one studio.
- **Intended understanding:** Clear capability scope for each pillar.
- **Visual asset:** `showcase-interiors.jpg` & `showcase-upvc.jpg` (`4:3`).
- **Image crop & responsive:** `50vw` desktop, `100vw` mobile.
- **Interaction:** Linked editorial frames + `Compare Services` & pillar CTAs.
- **Motion:** `ImageReveal` + native `.kvn-scroll-depth` + `RevealStaggerItem` checkmarks.
- **3D requirement:** None.
- **Supporting copy:** `01 Home Interiors & Modular Kitchen`, `02 uPVC Windows & Doors / Installation` + concise bullets.
- **CTA:** `Explore Home Interiors` (`/interiors`), `Explore uPVC Systems` (`/upvc-windows-doors`).
- **Mobile adaptation:** Stacked vertical pillars.
- **Accessibility:** Semantic `<article>`, crisp contrast, descriptive alts.
- **Performance impact:** Lazy-loaded below fold.
- **Fallback:** `#F4F5F7` aspect-locked frame.
- **Acceptance criteria:** Zero horizontal overflow; clear distinction between both pillars.

### 1.3 Selected Work (`ProjectShowcase.tsx`)
- **Customer question:** Can I see real visual proof of spaces and uPVC openings?
- **Business message:** Architectural interiors, modular kitchens, and daylight fenestration.
- **Intended understanding:** Quality direction across both services + invitation into `/portfolio`.
- **Visual asset:** `portfolio-kitchen.jpg`, `portfolio-upvc-villa.jpg`, `portfolio-living.jpg`.
- **Image crop & responsive:** Asymmetric `7 + 5` grid desktop, stacked mobile (`16:10`).
- **Interaction:** Cards link directly to `/portfolio/[slug]`.
- **Motion:** `ImageReveal` + `RevealStaggerItem` + `1.025` hover zoom.
- **3D requirement:** None.
- **Supporting copy:** Title, category tag, 1-line summary.
- **CTA:** `View Project` -> `/portfolio/[slug]`, `View Portfolio` -> `/portfolio`.
- **Mobile adaptation:** Single-column cards.
- **Accessibility:** Full link labels, `44px` hit height.
- **Performance impact:** Lazy-loaded; zero duplicate image requests.
- **Fallback:** Static grid with preserved `16:10` aspect ratio.
- **Acceptance criteria:** Every card opens its real `/portfolio/[slug]` detail route.

### 1.4 Working Process & Why Choose KVN (`ProcessGuideSection.tsx`)
- **Customer question:** How does working with KVN unfold from enquiry to handover?
- **Business message:** Clear 4-stage coordination eliminating vendor gaps.
- **Intended understanding:** Predictable workflow from Consultation to Handover.
- **Visual asset:** Deep Navy `#012549` architectural band with `#F0B429` step indices.
- **Image crop & responsive:** Typographic grid (`4` cols desktop, `2` tablet, `1` mobile).
- **Interaction:** Direct `Schedule Site Study` CTA.
- **Motion:** `RevealStaggerItem` across steps `01–04` and 3 value pillars.
- **3D requirement:** None.
- **Supporting copy:** Concise 2-line step descriptions (no fabricated SLAs).
- **CTA:** `Schedule Site Study` -> `/contact`.
- **Mobile adaptation:** Stacked steps.
- **Accessibility:** High contrast white/gold on `#012549`.
- **Performance impact:** Zero external assets.
- **Fallback:** Pure HTML/CSS server rendered.
- **Acceptance criteria:** Sequential `h2 → h3` headings; clear workflow visibility.

### 1.5 Direct Studio Trust (`TestimonialsBand.tsx`)
- **Customer question:** Can I trust this Coimbatore studio in person?
- **Business message:** Visit our Marudhamalai Adivaram studio (`Mon–Sat, 10 AM–7 PM`).
- **Intended understanding:** Real local presence; no fake reviews.
- **Visual asset:** Framed `#FAF8F5` / `#FFFFFF` editorial callout.
- **Interaction:** Studio Appointment, WhatsApp, Google Maps Directions.
- **Motion:** `RevealText` entrance.
- **3D requirement:** None.
- **CTA:** `Request Studio Appointment`, `WhatsApp`, `Directions`.
- **Acceptance criteria:** Verified address & hours only; zero fabricated quotes.

### 1.6 Studio Story & Enquiry CTA (`AboutStoryBand.tsx`, `EnquiryCtaBand.tsx`, `SiteFooter.tsx`)
- **Visual asset:** `about-studio.jpg` (`4:5`) + full official `kvn-logo-full.jpg` in footer.
- **CTA:** `About KVN Interiors`, `Request Consultation`, `WhatsApp +91 76039 22493`, `Call`.
- **Acceptance criteria:** Footer clears sticky mobile bar; official logo proportions preserved.

---

## 2. Dedicated Routes Matrix

| Route | Customer Question | Visual Asset | Interaction & 3D | Motion | Primary CTA | Fallback & Accessibility |
|---|---|---|---|---|---|---|
| `/interiors` | How does KVN plan kitchens, rooms & renovations? | `hero-kitchen.jpg`, `portfolio-living.jpg`, `portfolio-*.jpg` | **Interior & Kitchen Hotspot Explorer** (`InteriorHotspotExplorer.tsx`): toggle Kitchen / Living views + interactive architectural hotspots (`button` pins + synced explanation card) | `ImageReveal` + `RevealStaggerItem` | `Plan Your Home Interiors` (`/contact?service=interiors`) | Full keyboard tab order across hotspots; zero reliance on hover |
| `/upvc-windows-doors` | What opening styles exist & how do they work? | `hero-upvc.jpg`, `portfolio-upvc-*.jpg` | **Interactive 3D uPVC Opening & Profile Explorer** (`UpvcProfileViewer.tsx`): `Casement Swing` / `Sliding Sash` / `Closed Seal` modes + 5 component tabs + orbit/zoom/reset | Demand-driven 3D sash lerp + `ImageReveal` | `Enquire for uPVC Installation` (`/contact?service=upvc`) | Static SVG window elevation if WebGL unsupported or context lost; lazy-mounted via `IntersectionObserver` |
| `/portfolio` & `/portfolio/[slug]` | What interiors & uPVC work can I inspect? | `portfolio-*.jpg` | Category & focus filter, duplicate-free `Load More`, Lightbox gallery (`ProjectGalleryViewer.tsx`) | `ImageReveal` + hover zoom | `View Project`, `Enquire About This Service` | Direct route links + `Escape` / focus restoration on Lightbox |
| `/services` | Should I book Interiors, uPVC, or Both? | `showcase-interiors.jpg`, `showcase-upvc.jpg` | Side-by-side comparison cards | `ImageReveal` + `RevealStaggerItem` | `Explore Home Interiors` / `Explore uPVC Systems` | Server-rendered layout |
| `/about` | Who is KVN Interiors & where is the studio? | `about-studio.jpg` | Google Maps directions + capability matrix | `ImageReveal` + `RevealStaggerItem` | `Book Studio Consultation` | Server-rendered |
| `/contact` | How do I send my exact Interiors or uPVC requirement? | Studio sidebar (`#012549`) | Smart conditional `EnquiryForm` (`Interiors` / `uPVC` / `Both`), Zod validation, Resend API | `RevealText` | `Submit Enquiry`, `Chat on WhatsApp` | Honest `503` WhatsApp recovery |
| `/privacy`, `/terms`, `404` | How is my enquiry data handled / how do I recover? | Editorial typography | Direct return links | `RouteTransitionShell` | `Return Home` / `Contact Studio` | Accessible `Read`-mode layout |
