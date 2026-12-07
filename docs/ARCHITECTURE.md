# System Architecture — KVN Interiors

## 1. Locked Technology Stack

| Layer | Choice | Version Target | Rationale |
|---|---|---|---|
| Framework | Next.js (App Router) | `16.5.0` (16.x) | Server Components by default, static/ISR route optimization, native metadata/sitemap/robots |
| UI Runtime | React / React DOM | `19.3.1` | Official compatible React runtime for Next.js 16 |
| Language | TypeScript (`strict: true`) | `5.x` | End-to-end type safety across content schemas, form validation, and API handlers |
| Styling | Tailwind CSS + PostCSS | `4.3.5` (4.x) | CSS-first `@theme` design tokens, zero-runtime utility generation |
| Icons | `lucide-react` | `1.88.0` | Consistent stroke SVG icon system |
| Motion | `motion` (Framer Motion) + CSS | `15.0.1` | Selective, reduced-motion-aware editorial transitions |
| 3D Viewer | `three` (dynamically loaded) | `0.17x+` / latest verified | Progressive non-blocking interactive uPVC architectural profile viewer |
| Email Delivery | `resend` | `6.42.0` | Server-side enquiry email dispatch in `/api/enquiry` |
| Validation | `zod` | `3.x` / `4.x` verified | Shared strict schema validation for client + server API routes |

## 2. Directory Structure

```text
├── docs/                          # 25 authoritative governance & engineering documents
├── public/
│   ├── brand/                     # Exact KVN logo artwork (full + compact header crop)
│   └── images/                    # Local high-res illustrative architectural assets
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout, fonts (Bodoni Moda, Hanken Grotesk), Header/Footer, JSON-LD
│   │   ├── globals.css            # Tailwind CSS v4 @theme tokens, selection, focus, reduced-motion
│   │   ├── page.tsx               # Homepage (/)
│   │   ├── about/page.tsx         # About (/about)
│   │   ├── services/page.tsx      # Services Overview (/services)
│   │   ├── interiors/page.tsx     # Home Interiors & Modular Kitchen (/interiors)
│   │   ├── upvc-windows-doors/page.tsx # uPVC Windows & Doors (/upvc-windows-doors)
│   │   ├── portfolio/
│   │   │   ├── page.tsx           # Portfolio index (/portfolio)
│   │   │   └── [slug]/page.tsx    # Project detail (/portfolio/[slug])
│   │   ├── contact/page.tsx       # Contact & Smart Enquiry (/contact)
│   │   ├── privacy/page.tsx       # Privacy Policy (/privacy)
│   │   ├── terms/page.tsx         # Terms of Use (/terms)
│   │   ├── not-found.tsx          # Custom architectural 404
│   │   ├── robots.ts              # Technical SEO robots.txt
│   │   ├── sitemap.ts             # Dynamic sitemap.xml
│   │   └── api/enquiry/route.ts   # Secure server-side enquiry handler
│   ├── components/
│   │   ├── layout/                # SiteHeader, SiteFooter, MobileActionBar
│   │   ├── home/                  # HeroCarousel, DualShowcase, ProjectShowcase, ProcessGuideSection, TestimonialsBand, AboutStoryBand, EnquiryCtaBand
│   │   ├── interactive/           # UpvcProfileViewer, InteriorHotspotExplorer, AmbientAudioControl
│   │   ├── portfolio/             # PortfolioExplorer, ProjectCard
│   │   ├── contact/               # EnquiryForm
│   │   └── ui/                    # Reusable SectionHeading, BrandLink, ProvenanceBadge
│   ├── data/
│   │   ├── business.ts            # Single source of truth for verified KVN contact, hours, capabilities
│   │   ├── media.ts               # Verified asset paths & honest provenance metadata
│   │   └── projects.ts            # Curated showcase projects for Portfolio & Homepage
│   └── lib/
│       ├── analytics.ts           # Implementation-neutral zero-PII event emitter
│       ├── enquiry-schema.ts      # Zod conditional validation schema + limits
│       ├── rate-limit.ts          # Sliding-window IP rate limiter
│       └── seo.ts                 # Canonical metadata & LocalBusiness JSON-LD helpers
└── tests/                         # Unit, integration, and E2E verification suite
```

## 3. Rendering & Data Flow

- **Server Components by Default:** Every page, metadata export, footer, capability list, and project lookup renders on the server for minimal JS payload and instant First Contentful Paint.
- **Targeted Client Boundaries:** Only `SiteHeader` (mobile drawer), `HeroCarousel`, `InteriorHotspotExplorer`, `PortfolioExplorer`, `ProjectGalleryViewer`, `EnquiryForm`, `UpvcProfileViewer`, `MotionPrimitives` / `RouteTransitionShell`, and `AmbientAudioControl` run `'use client'`.
- **No Database / No CMS / No Auth:** All verified business info and showcase records live in strongly typed TypeScript modules under `src/data/`.
