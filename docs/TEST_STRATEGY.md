# Test Strategy — KVN Interiors

## 1. Verification Pyramid

| Layer | Tooling | Scope | Pass Criteria |
|---|---|---|---|
| **Static Type & Lint** | `tsc --noEmit`, `eslint` (`npm run lint`) | Entire codebase | 0 TypeScript errors, 0 ESLint errors |
| **Production Build** | `npm run build` | All routes, static generation, CSS compilation, route handlers | Clean exit `0`, all 10+ routes compiled |
| **Unit Tests** | Node test runner / Vitest (`tests/unit/`) | `enquiry-schema.ts` (common + Interiors + uPVC + Both validation, phone/email edge cases), `rate-limit.ts`, HTML sanitizer, portfolio filtering/pagination logic | 100% pass across valid & invalid boundary cases |
| **API Integration Tests** | Next.js route handler direct tests (`tests/integration/`) | `POST /api/enquiry` (size limit, JSON error, honeypot, conditional validation, missing Resend env `503` honesty, mocked Resend `200` acceptance & `502` rejection) | 100% pass without faking delivery |
| **Responsive & Browser Visual Verification** | Built-in Browser Subagent / headless verification against running `npm run start` server | All core routes (`/`, `/interiors`, `/upvc-windows-doors`, `/portfolio`, `/portfolio/[slug]`, `/about`, `/services`, `/contact`, `/privacy`, `/terms`, `/non-existent-404`) at `390x844` (mobile), `768x1024` (tablet), `1440x900` (desktop) | Zero console errors, zero horizontal overflow, verified logo rendering, broken-image count = 0, working carousel, portfolio Load More, 3D viewer fallback/orbit, and conditional enquiry form |
| **Accessibility & SEO Spot Checks** | DOM / keyboard / contrast / heading & metadata checks | All pages | Single `h1`, skip link operable, keyboard focus visible, `sitemap.xml` & `robots.txt` valid |

## 2. Integrity Policy

- Never weaken assertions, skip failing tests, or mock away real schema/validation bugs to obtain green builds.
- Report exact command outputs, scope, and any deferred provider dependencies (such as live Resend sandbox/production key delivery) transparently.
