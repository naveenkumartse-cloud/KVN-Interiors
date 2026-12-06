# Requirements Traceability Matrix — KVN Interiors

| Req ID | Requirement Summary | Source Doc | Planned Implementation | Verification Method |
|---|---|---|---|---|
| **REQ-01** | Standalone Next.js 16.x + React + TS strict + Tailwind 4.x | `ARCHITECTURE.md` | `package.json`, `tsconfig.json`, `globals.css` | `npm run build`, `tsc --noEmit` |
| **REQ-02** | Official KVN logo preserved untouched (header compact, footer full) | `BRAND_AND_DESIGN_SYSTEM.md` | `public/brand/kvn-logo-header.png`, `kvn-logo-full.jpg`, `SiteHeader`, `SiteFooter` | Visual inspection |
| **REQ-03** | Exact palette (`#012549` navy, restrained `#C68401` gold, `#FAF8F5`/`#FFFFFF`) & fonts (`Bodoni Moda`, `Hanken Grotesk`) | `BRAND_AND_DESIGN_SYSTEM.md` | `globals.css`, `layout.tsx` | Computed style & visual review |
| **REQ-04** | Verified contact info (`+91 76039 22493`, Coimbatore address, Mon–Sat 10 AM–7 PM) & zero fabricated claims | `BUSINESS_PROFILE.md` | `src/data/business.ts`, Footer, Contact, JSON-LD | Content & SEO audit |
| **REQ-05** | All 11 required routes (`/`, `/about`, `/services`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/[slug]`, `/contact`, `/privacy`, `/terms`, `404`) | `PRD.md` | `src/app/**/page.tsx`, `not-found.tsx` | Build & route navigation check |
| **REQ-06** | Homepage 8-section order + accessible 3-slide 6s Hero Carousel | `VISUAL_STORYTELLING_STRATEGY.md` | `src/app/page.tsx`, `HeroCarousel.tsx` | Interactive browser & keyboard check |
| **REQ-07** | Portfolio filtering, conditional subcategories, duplicate-free Load More, clear end state | `UX_AND_INTERACTION_SPECIFICATION.md` | `PortfolioExplorer.tsx`, `src/data/projects.ts` | Unit tests + browser interaction |
| **REQ-08** | Smart conditional enquiry form & secure `/api/enquiry` with Resend + honeypot + rate limit | `SECURITY_AND_PRIVACY.md` | `EnquiryForm.tsx`, `src/app/api/enquiry/route.ts`, `enquiry-schema.ts` | Unit + API integration tests |
| **REQ-09** | Selective 3D uPVC viewer (rotate, zoom, highlight, fallback), miniature designer guide, muted-by-default audio | `UX_AND_INTERACTION_SPECIFICATION.md` | `UpvcProfileViewer.tsx`, `StudioDesignerGuide.tsx`, `AmbientAudioControl.tsx` | Browser & reduced-motion check |
| **REQ-10** | Technical SEO (`sitemap.ts`, `robots.ts`, unique metadata, canonicals, JSON-LD) & WCAG 2.2 AA targets | `SEO_AND_LOCAL_SEARCH.md` | `src/lib/seo.ts`, page metadata exports | Build & DOM inspection |
