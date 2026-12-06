# Visual Storytelling Strategy — KVN Interiors

This document defines the mandatory communication contract for every page and major section before any UI code is written.

## 1. Homepage (`/`) — Section-by-Section Visual Matrix

### Section 1: Full-Screen 3-Slide Hero Carousel
- **Business message:** KVN Interiors unites bespoke Home Interiors & Modular Kitchens with precision uPVC Windows & Doors under one Coimbatore studio.
- **Customer understanding:** Within 5 seconds, the visitor knows the two core offerings, the studio's architectural taste level, and how to enquire or view work.
- **Visual narrative:** Three full-bleed architectural scenes transitioning gracefully every ~6 seconds: (1) Warm luxury living room & interior joinery, (2) Architectural uPVC sliding doors & windows framing daylight, (3) Customized modular kitchen & spatial planning.
- **Image direction:** Landscape 16:9 desktop / portrait-friendly center-weighted mobile crops; warm natural daylight, clean architectural lines, zero clutter. Clearly tagged as illustrative visual showcase pending client-supplied KVN hero photography.
- **Composition:** Full-viewport (`min-h-[85dvh]` / `100dvh` capped gracefully so controls sit cleanly above the fold), directional bottom-left dark navy gradient scrim (`rgba(1, 37, 73, 0.72)` to transparent) ensuring ≥7:1 white text contrast without muting the architecture.
- **Typography:** Large `Bodoni Moda` H1 (`clamp(2.5rem, 5vw, 4.75rem)`), 1 concise sub-line in `Hanken Grotesk`.
- **Motion:** Cross-dissolve + gentle `1.04 → 1.0` scale settle; pauses on hover, keyboard focus, or user pause toggle; disabled under `prefers-reduced-motion`.
- **Supporting copy:** Slide label, crisp 5–8 word headline, 1-sentence clarification.
- **CTA:** Primary: `Book a Consultation` (`/contact`) + Secondary: `Explore Portfolio` (`/portfolio`).
- **Mobile adaptation:** Tall editorial crop (`min-h-[78dvh]`), bottom-anchored readable stack, swipe support + accessible prev/next & 3 dot controls (`44x44px` tap targets).
- **Fallback:** High-contrast `#012549` architectural ground if image fails to load.

### Section 2: Dual Service Showcase (Home Interiors & uPVC Windows & Doors)
- **Business message:** Two specialized disciplines delivered seamlessly together or independently.
- **Customer understanding:** Clear distinction between Interior Design/Modular Kitchens and uPVC Windows & Doors, with confirmed capabilities for each.
- **Visual narrative:** Asymmetric split editorial panels — left/top large vertical interior kitchen & living composition; right/bottom architectural uPVC casement & sliding facade composition.
- **Image direction:** Tactile wood/stone/matte-lacquer cabinetry for Interiors; clean-framed multi-pane daylight fenestration for uPVC.
- **Composition:** Editorial 2-column asymmetric split with overlapping hairline index labels (`01` Interiors / `02` uPVC) and generous breathing room.
- **Typography:** `Bodoni Moda` section title + pillar headings; `Hanken Grotesk` concise capability bullet points.
- **Motion:** Subtle hover scale `1.02` on photo container + hairline arrow slide.
- **Supporting copy:** Confirmed capabilities only (Space planning, Colour selection, Furniture & décor guidance, Renovations; Windows, Doors, Installation).
- **CTA:** `Explore Home Interiors` (`/interiors`) and `Explore uPVC Systems` (`/upvc-windows-doors`).
- **Mobile adaptation:** Stacked full-bleed cards with clear aspect ratios (`4/3`).
- **Fallback:** Solid warm `#F4F5F7` frame with SVG architectural line elevation.

### Section 3: Cinematic Project Showcase
- **Business message:** Evidence of spatial discipline across residential interiors, modular kitchens, and uPVC installations.
- **Customer understanding:** Visual proof of finish quality and invitation to explore full portfolio.
- **Visual narrative:** Editorial staggered showcase featuring 3 flagship curated showcase entries (honestly marked as Illustrative Concept Showcase awaiting client project photography).
- **Image direction:** Wide architectural feature frame paired with two tall detail/room frames.
- **Composition:** Asymmetric 7-column + 5-column magazine spread on `#FAF8F5` ground.
- **Typography:** `Bodoni Moda` project titles + `Hanken Grotesk` location/category tags.
- **Motion:** Image frame zoom `1.025` on hover.
- **Supporting copy:** Concise 1-line spatial summary per entry.
- **CTA:** `View Full Portfolio` (`/portfolio`) and direct links to `/portfolio/[slug]`.
- **Mobile adaptation:** Single-column vertical editorial stream.
- **Fallback:** Architectural grid placeholder with aspect-ratio lock.

### Section 4: Why Choose KVN & Working Process Combined
- **Business message:** Thoughtful, end-to-end execution from space understanding to clean installation, plus an interactive miniature designer guide.
- **Customer understanding:** Why working with one integrated interior + uPVC studio prevents contractor friction, and the exact 4-step working sequence.
- **Visual narrative:** Deep Navy (`#012549`) architectural band contrasting process clarity with warm alabaster text, paired with an optional interactive Miniature Studio Guide card (3D stylized Indian male designer character brief).
- **Image direction:** Custom architectural line iconography + clean stylized studio visual.
- **Composition:** Left editorial narrative & 4-stage process rail; right interactive Designer Guide / studio insight module.
- **Typography:** White/ivory `Bodoni Moda` headings on `#012549` with `#C68401` subtle gold step dividers.
- **Motion:** Subtle step highlight on focus/hover; idle breathing on miniature guide when enabled (respects reduced motion).
- **Supporting copy:** 4 verified process stages (Consultation & Space Study → Design & Material Selection → Precision Fabrication / Sourcing → Installation & Handover).
- **CTA:** `Start Your Project` (`/contact`).
- **Mobile adaptation:** Vertical timeline steps with full-width guide panel.
- **Fallback:** Static crisp portrait/card if 3D/motion disabled.

### Section 5: Authentic Customer Testimonials (Client Stories Slot)
- **Business message:** Trust rooted in honesty — verified client stories appear only when approved by real homeowners.
- **Customer understanding:** KVN respects client privacy and does not fabricate fake 5-star reviews.
- **Visual narrative:** Refined architectural quote frame on `#FFFFFF` surface transparently displaying a verified-pending client stories band alongside direct studio visit & WhatsApp consultation invitation.
- **Image direction:** Warm neutral architectural detail backdrop.
- **Composition:** Centered editorial monograph band with clear boundary.
- **Typography:** `Bodoni Moda` headline; `Hanken Grotesk` transparent statement.
- **Motion:** None (calm editorial stillness).
- **Supporting copy:** Clear note that verified client reviews are published only with homeowner permission, paired with an invitation to visit the Coimbatore studio or request a direct consultation.
- **CTA:** `Visit Studio / Book Consultation` (`/contact`).
- **Mobile adaptation:** Compact centered layout.
- **Fallback:** Always renders cleanly with zero external dependency.

### Section 6: About KVN Story & Ambient Experience
- **Business message:** Rooted in Coimbatore (`Marudhamalai Adivaram`), built around personalized space planning and honest craftsmanship.
- **Customer understanding:** Who KVN Interiors is, confirmed studio capabilities, and working hours.
- **Visual narrative:** Split architectural portrait composition showing warm interior materiality + subtle ambient brand soundscape toggle (muted by default).
- **Image direction:** Warm wood, natural stone, brass hardware, and daylight window detailing.
- **Composition:** 5-column visual frame + 7-column editorial narrative with confirmed capability list.
- **Typography:** `Bodoni Moda` story heading + `Hanken Grotesk` readable `65ch` prose.
- **Motion:** Calm hover state on studio visual; optional ambient chime toggle (muted by default).
- **Supporting copy:** Confirmed capabilities, Coimbatore location, Mon–Sat 10 AM–7 PM hours.
- **CTA:** `About KVN Interiors` (`/about`).
- **Mobile adaptation:** Image above narrative.
- **Fallback:** Graceful static rendering.

### Section 7: Cinematic Enquiry CTA
- **Business message:** Turning inspiration into a real conversation is effortless.
- **Customer understanding:** Two clear paths: complete the tailored enquiry form or message directly on WhatsApp.
- **Visual narrative:** High-contrast architectural closing band with subtle warm lighting backdrop.
- **Composition:** Centered/split conversion anchor with spacious padding.
- **Typography:** `Bodoni Moda` invitation + crisp button labels.
- **CTA:** `Request a Consultation` (`/contact`) & `WhatsApp +91 76039 22493`.
- **Mobile adaptation:** Full-width stacked buttons (`min-h-[48px]`).
- **Fallback:** Deep navy solid ground if backdrop unavailable.

### Section 8: Architectural Visual Footer
- **Business message:** Complete studio coordinates, service navigation, and brand anchor.
- **Customer understanding:** Instant access to phone, WhatsApp, Coimbatore directions, hours, services, and legal pages.
- **Visual narrative:** Crisp `#FFFFFF` or `#012549` footer featuring the **full original KVN INTERIOR logo with tagline** on a clean white architectural plate.
- **Composition:** 4-column structured grid (Brand & Address, Services, Studio & Legal, Direct Contact).
- **CTA:** Google Maps Directions, Click-to-call, WhatsApp, `/contact`.

---

## 2. Sub-Page Visual Summaries

- **`/interiors`:** Full-bleed interior kitchen hero → 5 confirmed capabilities mosaic (Personalized Design, Space Planning, Colour Selection, Furniture & Décor Guidance, Homes & Small Commercial Renovations) → Featured interior concepts → Process → Interiors-preselected Enquiry CTA.
- **`/upvc-windows-doors`:** Architectural daylight uPVC hero → Interactive 3D uPVC Architectural Profile Explorer (rotate/zoom/component highlights — zero fabricated specs) → Window & Door Typologies (Sliding, Casement, Fixed/Ventilator, Doors) → Installation Portfolio → uPVC-preselected Enquiry CTA.
- **`/services`:** Side-by-side deep comparison of Pillar 1 (Home Interiors & Modular Kitchen) and Pillar 2 (uPVC Windows & Doors / Installation) + Combined Whole-Home Advantage → Enquiry CTA.
- **`/portfolio` & `/portfolio/[slug]`:** Editorial masonry/staggered gallery with category filtering (`All`, `Home Interiors`, `uPVC Windows & Doors`), Load More pagination without duplicates, honest illustrative status disclosure, and rich detail pages.
- **`/about`:** Architectural studio story, confirmed capabilities matrix, design philosophy, working process, Coimbatore address & hours, and studio CTA.
- **`/contact`:** Editorial split: Left verified Coimbatore studio details + WhatsApp + Google Maps directions; Right smart conditional enquiry form.
- **`/privacy` & `/terms` & `404`:** Clean `Read`-mode editorial typography (`65ch` measure) on `#FAF8F5` with direct return paths.
