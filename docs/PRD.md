# Product Requirements Document (PRD) — KVN Interiors Website

## 1. Product Scope

Build the standalone production website for **KVN Interiors** using Next.js 16.x (App Router), React 19.x, TypeScript (strict), and Tailwind CSS 4.x.

## 2. Required Routes

| Route | Purpose | Primary Conversion Role |
|---|---|---|
| `/` | Homepage: 8-section visual storytelling & service routing | Route to `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/contact`, WhatsApp |
| `/about` | Brand identity, confirmed capabilities, philosophy, process, verified location | Trust → Enquiry CTA |
| `/services` | Overview comparing both principal business areas with direct paths | Understand → Route to dedicated service pages |
| `/interiors` | Dedicated Home Interiors & Modular Kitchen experience | Explore capabilities & projects → Interiors Enquiry |
| `/upvc-windows-doors` | Dedicated uPVC Windows & Doors / Installation experience + interactive 3D profile viewer | Explore product & installation → uPVC Enquiry |
| `/portfolio` | Filterable project gallery (All, Interiors, uPVC + conditional subcategories, Load More) | Visual proof → Project Detail or Enquiry |
| `/portfolio/[slug]` | Individual project narrative & photography page | Deep trust → Similar Project Enquiry |
| `/contact` | Smart conditional enquiry form + WhatsApp + Phone + Coimbatore Address + Google Maps | Primary & Secondary Conversion |
| `/privacy` | Privacy Policy explaining enquiry data handling & Resend transmission | Legal & Trust Transparency |
| `/terms` | Terms of Website Use | Legal & Trust Transparency |
| `/not-found` (`404`) | Branded architectural custom 404 recovery page | Recover lost visitors to `/` or `/contact` |

## 3. Functional Requirements

1. **Homepage 8-Section Architecture (Exact Order):**
   1. Full-screen cinematic 3-slide hero carousel (Home Interiors, uPVC Windows & Doors, Customized Interior Solutions) with ~6s auto-advance, prev/next controls, 3 indicators, pause on hover/focus, touch swipe, keyboard navigation, reduced-motion support, and responsive image crops.
   2. Home Interiors & uPVC Windows & Doors Dual Showcase.
   3. Cinematic Project Showcase (featured architectural works with honest provenance disclosure).
   4. Why Choose KVN & Working Process Combined.
   5. Customer Testimonials / Client Stories section (honestly structured as verified client story slots awaiting client permission — zero fabricated quotes).
   6. Cinematic About KVN Story (plus optional selective miniature designer character & progressive audio ambient control, muted by default).
   7. Cinematic Enquiry CTA.
   8. Architectural Visual Footer (full logo, verified contact, hours, navigation, Google Maps directions, Privacy/Terms).
2. **Smart Conditional Enquiry System (`/contact` + `/api/enquiry`):**
   - Service selector: `Home Interiors & Modular Kitchen` | `uPVC Windows & Doors` | `Both / Complete Space`.
   - Common fields: Name, Phone (+91 / Indian & international valid phone validation), Optional Email, Preferred Contact Method (`Phone` | `WhatsApp` | `Email`).
   - Interiors conditional fields: Requirement Type, Property Type, Location, Description.
   - uPVC conditional fields: Scope (`Windows` | `Doors` | `Both`), Project Nature (`New Installation` | `Replacement`), Approximate Quantity / Dimensions (optional), Location, Description.
   - Reference image upload: **Formally deferred** pending client object-storage/virus-scan decision (clearly documented in `DECISION_LOG.md` & `SECURITY_AND_PRIVACY.md` — no insecure mock upload).
   - Server-side validation, honeypot, rate limiting, payload size guard, and Resend email delivery. Never fakes delivery success when `RESEND_API_KEY` or destination email is unconfigured.
3. **Interactive 3D & Selective Audio Enhancements:**
   - Progressive, non-blocking Three.js / WebGL or interactive 3D uPVC architectural profile viewer (rotate, zoom, component highlight for frame, multi-chamber profile, sash, hardware, glazing — without unverified spec claims or configurator editing). Static accessible fallback provided automatically.
   - Selective miniature designer guide card/stage (with static fallback matching approved 3D character brief, without invented claims).
   - Muted-by-default subtle Web Audio brand soundscape / gentle UI sound toggle with zero unexpected autoplay.
4. **Portfolio Filtering & Load More:**
   - Category tabs (`All`, `Home Interiors`, `uPVC Windows & Doors`) plus honest subcategories only where projects exist.
   - Incremental "Load More" pagination preserving active category filter, preventing duplicates, and displaying a clear end state.

## 4. Non-Functional Requirements

- **TypeScript:** `strict: true`, zero `any` escape hatches in app code.
- **Accessibility:** Target WCAG 2.2 AA (keyboard operable, visible focus rings, `prefers-reduced-motion`, ≥4.5:1 contrast, aria-live form errors & carousel controls).
- **Performance:** Server Components by default, `next/image` responsive optimization, `next/font/google` for Bodoni Moda & Hanken Grotesk, dynamic imports for heavy interactive/3D modules.
- **Honesty:** Zero invented stats, testimonials, specs, or email addresses.
