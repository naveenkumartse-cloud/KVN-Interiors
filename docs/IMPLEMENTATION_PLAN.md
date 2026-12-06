# Implementation Plan — KVN Interiors

## Phase Sequence (Dependency-Aware)

### Stage A — Foundation & Design Tokens
1. Scaffold Next.js 16.5.0 (`App Router`, React 19.3.1, TypeScript strict, Tailwind CSS 4.3.5, `npm`).
2. Install verified dependencies (`lucide-react`, `motion`, `resend`, `zod`, `three`, `@types/three`, `vitest`).
3. Preserve supplied official logo in `public/brand/kvn-logo-full.jpg` and lossless compact header crop `public/brand/kvn-logo-header.png`.
4. Generate high-resolution illustrative architectural & uPVC placeholder media into `public/images/` via `image-generator` subagent (zero external hotlinks).
5. Configure `src/app/globals.css` (`@theme` tokens, selection, focus rings, reduced motion) and `src/app/layout.tsx` (`Bodoni_Moda`, `Hanken_Grotesk`, metadata, LocalBusiness JSON-LD).
6. Create typed data modules: `src/data/business.ts`, `src/data/media.ts`, `src/data/projects.ts`.

### Stage B — Shared Layout, Navigation & Utilities
1. `SiteHeader.tsx` (compact official logo, 5 clean links, primary `Book Consultation` CTA, accessible mobile drawer).
2. `SiteFooter.tsx` (full official logo on architectural white plate, Coimbatore studio info, hours, Google Maps link, legal links, honest imagery note).
3. `MobileActionBar.tsx` (mobile-only clean Call + WhatsApp + Enquire quick bar with safe-area padding).
4. `AmbientAudioControl.tsx` (muted-by-default original Web Audio soundscape toggle).

### Stage C — Homepage (`/`) — 8 Editorial Sections
1. `HeroCarousel.tsx` (3 full-screen slides, 6s auto-advance, pause on hover/focus/toggle, prev/next, 3 indicators, touch swipe, reduced-motion support).
2. `DualShowcase.tsx` (Asymmetric editorial showcase for Home Interiors & Modular Kitchens and uPVC Windows & Doors).
3. `ProjectShowcase.tsx` (Featured architectural projects with honest illustrative labelling & direct `/portfolio/[slug]` routes).
4. `ProcessGuideSection.tsx` (Why Choose KVN + 4-Step Working Process + `StudioDesignerGuide.tsx` miniature designer interactive guide).
5. `TestimonialsBand.tsx` (Honest Client Stories & Verified Review transparency band — zero invented quotes).
6. `AboutStoryBand.tsx` (Coimbatore studio narrative & confirmed capabilities).
7. `EnquiryCtaBand.tsx` (Conversion closing band: `/contact` + WhatsApp `+91 76039 22493`).
8. Footer.

### Stage D — About (`/about`) & Services (`/services`)
- `/about`: Architectural studio story, capabilities matrix, philosophy, working process, Coimbatore directions.
- `/services`: Side-by-side comparison of Interiors & uPVC divisions, suitability guide, direct page links.

### Stage E — Dedicated Service Experiences (`/interiors` & `/upvc-windows-doors`)
- `/interiors`: Hero, 5 confirmed capabilities + Modular Kitchen focus, interior project showcase, design approach, Interiors CTA.
- `/upvc-windows-doors`: Architectural hero, dynamic `UpvcProfileViewer.tsx` (Three.js rotate/zoom/highlight with SVG fallback), window & door typologies (without fabricated specs), installation showcase, uPVC CTA.

### Stage F — Portfolio (`/portfolio` & `/portfolio/[slug]`)
- `PortfolioExplorer.tsx`: Category filter tabs (`All`, `Home Interiors`, `uPVC Windows & Doors`), conditional subcategories, duplicate-free Load More pagination, clear end state.
- `/portfolio/[slug]`: Dynamic project detail narrative, gallery, scope tags, related projects, tailored enquiry CTA.

### Stage G — Contact & Secure Enquiry System (`/contact` & `/api/enquiry`)
- `src/lib/enquiry-schema.ts`, `src/lib/rate-limit.ts`, `src/app/api/enquiry/route.ts` (Resend integration, honeypot, rate limit, size limit, HTML escaping).
- `EnquiryForm.tsx` (smart conditional Interiors/uPVC/Both fields, query-param prefill, accessible inline validation, WhatsApp fallback).
- `/privacy`, `/terms`, `not-found.tsx`, `robots.ts`, `sitemap.ts`.

### Stage H — Testing, Browser Visual Review, Independent Audit & Remediation
- Run `tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`.
- Inspect all routes in live browser across mobile (`390x844`), tablet (`768x1024`), and desktop (`1440x900`).
- Execute independent senior audit, fix findings, re-verify, and update `VISUAL_REVIEW_REPORT.md` & `PRODUCTION_READINESS.md`.
