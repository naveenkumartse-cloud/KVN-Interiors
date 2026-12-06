# SEO and Local Search — KVN Interiors

## 1. Local Discovery Focus

- **Primary Market:** Coimbatore, Tamil Nadu (verified studio address: No.18, SJ Garden, IOB Colony, Marudhamalai Adivaram, Coimbatore, Tamil Nadu 641046).
- **Primary Search Intents:**
  - Home interiors & modular kitchens in Coimbatore
  - uPVC windows and doors installation in Coimbatore
  - Customized residential & small commercial interior design Coimbatore
- **Strict Honesty Rule:** Never stuff unverified city names, fake ratings (`AggregateRating` forbidden!), or fabricated review counts into metadata or JSON-LD.

## 2. Technical SEO Implementation

1. **Unique Per-Route Metadata (`generateMetadata` / `metadata`):**
   - Distinct `<title>` (`%s | KVN Interiors`) and `<meta name="description">` for every route (`/`, `/about`, `/services`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/[slug]`, `/contact`, `/privacy`, `/terms`).
   - Canonical URLs configured via `metadataBase` (resolved safely from `NEXT_PUBLIC_SITE_URL` with safe fallback `http://localhost:3000` when domain is pending).
   - Open Graph & Twitter card metadata referencing official branding.
2. **Structured Data (JSON-LD `LocalBusiness` / `HomeAndConstructionBusiness`):**
   - Placed safely on root layout / homepage using ONLY verified facts:
     - `name`: `"KVN Interiors"`
     - `telephone`: `"+91-76039-22493"`
     - `address`: exact verified street, locality (`Marudhamalai Adivaram`), city (`Coimbatore`), region (`Tamil Nadu`), postalCode (`641046`), country (`IN`).
     - `openingHoursSpecification`: Monday–Saturday, `10:00`–`19:00`.
     - `hasOfferCatalog`: Home Interiors & Modular Kitchen; uPVC Windows and Doors / Installation.
   - Omit `email`, `sameAs` social links, and `aggregateRating` until client supplies them.
3. **Crawlability:**
   - `src/app/sitemap.ts` generating entries for all public routes and portfolio project pages.
   - `src/app/robots.ts` allowing indexing of public pages and disallowing `/api/`.
4. **Semantic Heading & Alt Discipline:**
   - Single `<h1>` per page, sequential `<h2>`–`<h3>` hierarchy, descriptive image `alt` attributes grounded in visual content.
