# Risk Register — KVN Interiors

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| **RK-01** | Missing client-supplied assets (real project photos, hero photos, real testimonials, Resend API key, domain, business email) | Confirmed (Deferred) | Medium | Clearly mark illustrative visuals, keep testimonials honest/non-fabricated, return honest HTTP `503` + WhatsApp fallback if Resend env vars are absent, and track all in `PRODUCTION_READINESS.md`. |
| **RK-02** | WebGL/3D uPVC viewer fails or causes lag on low-end mobile devices | Medium | Medium | Lazy-load `three` via `next/dynamic` (`ssr: false`) exclusively on `/upvc-windows-doors`, wrap in ErrorBoundary, and always provide an instant interactive SVG architectural cutaway fallback. |
| **RK-03** | Gold accent text (`#C68401`) failing WCAG AA contrast on `#FFFFFF` / `#FAF8F5` | High if unchecked | High | Restrict `#C68401` to decorative hairlines/borders/icons ≥3:1; use `#9A6500` (4.7:1+) for small text accents on light backgrounds and `#F0B429` on `#012549` dark navy. |
| **RK-04** | Bot spam or abuse on `/api/enquiry` | Medium | Medium | Enforce 16 KB body limit, JSON check, hidden honeypot field, sliding-window IP rate limit (`5/10min`), strict Zod validation, and server-side HTML escaping. |
| **RK-05** | Hero carousel usability or motion sickness issues | Low | Medium | Pause on hover, keyboard focus, explicit Pause button, and `prefers-reduced-motion` media query. |
| **RK-06** | Scroll-reveal animations leaving text or images invisible during partial/fast scroll | High (Reproduced) | High | Early viewport-entry trigger (`+140px` rootMargin, `threshold: 0`), minimum `0.65` image opacity during reveal, synchronous card-level grouping, and reduced-motion/scroll fallback. |
| **RK-07** | Fixed bottom mobile contact bar occluding footer links/copyright at end of page | High (Reproduced) | Medium | Add `pb-24 lg:pb-0` clearance on `SiteFooter` below `lg` breakpoint. |
| **RK-08** | Headless Chromium / muted user devices cannot test speakers physically without OS hardware | Low | Low | Verify `AudioContext.state === "running"`, non-zero `GainNode` levels, real waveform synthesis tests in Vitest, AND manual speaker verification on Chromium + second browser by owner. |
