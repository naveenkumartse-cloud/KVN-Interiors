# SEO, Accessibility and Performance Specification — KVN Interiors

## 1. Local SEO Architecture (Coimbatore)

- **Metadata & Canonicals:** Unique `title` and `description` per route via `buildPageMetadata()` in `src/lib/seo.ts`, with automatic `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `http://localhost:3000` origin resolution.
- **Structured Data (`HomeAndConstructionBusiness` JSON-LD):** Emits strictly verified KVN Interiors name, Coimbatore address (`641046`), phone (`+91 76039 22493`), Monday–Saturday `10:00–19:00` hours, and two offer services—omitting unverified emails, social URLs, and fake ratings.
- **Crawlability:** `src/app/sitemap.ts` + `src/app/robots.ts`.

## 2. Accessibility Targets (WCAG 2.2 AA)

- Semantic landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<footer>`), skip link, sequential headings (`h1 → h2 → h3`), ≥4.5:1 text contrast (`#012549`, `#141920`, `#4B5563`, `#9A6500` on light; `#FFFFFF`, `#F0B429` on navy).
- Accessible Carousel (`HeroCarousel`), Interactive Hotspots (`InteriorHotspotExplorer`), 3D Assembly Controls (`UpvcProfileViewer`), Lightbox Modal (`ProjectGalleryViewer`), Mobile Drawer (`SiteHeader`), and Conditional Form (`EnquiryForm`).
- Strict `prefers-reduced-motion` parity across CSS and JS.

## 3. Core Web Vitals & Performance Discipline (`web.dev` Thresholds)

- **Targets:** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Strategies:**
  - Server Components by default; small isolated Client Components.
  - Hero Slide 1 prioritized (`priority`); Slides 2–3 rendered cleanly without eager simultaneous decode until needed/adjacent.
  - Below-the-fold WebGL 3D (`UpvcProfileViewer`) lazy-initialized on viewport approach (`IntersectionObserver`), using demand-driven rendering (0% idle CPU/GPU loop when settled) and visibility pause.
  - Fixed aspect-ratio containers on every image to hold `CLS ~ 0`.
