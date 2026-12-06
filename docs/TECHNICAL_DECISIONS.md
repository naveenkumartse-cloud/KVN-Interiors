# Technical Decisions — KVN Interiors

| ID | Decision Area | Choice | Rationale & Alternatives Considered |
|---|---|---|---|
| **TD-01** | Framework & Rendering | Next.js `16.5.0` App Router + React `19.3.1` | Locked requirement; maximizes SSR/SSG speed, clean metadata APIs, and strict Server/Client separation. |
| **TD-02** | Styling Engine | Tailwind CSS `4.3.5` with `@theme` in `globals.css` | Locked requirement; CSS-native design tokens ensure consistent `#012549` / `#C68401` / `#FAF8F5` styling without JS runtime cost. |
| **TD-03** | Font Loading | `next/font/google` (`Bodoni_Moda` + `Hanken_Grotesk`) | Zero third-party layout flash, automatic self-hosted font subsetting, `font-display: swap`. |
| **TD-04** | Logo Preservation | Raster crops from exact supplied JPEG (`kvn-logo-full.jpg` + `kvn-logo-header.png`) on white surfaces | Prompt strictly forbids redrawing, recolouring, or adding effects to official artwork. Using lossless PNG header crop on `#FFFFFF` header and full JPEG on crisp white footer plate preserves 100% pixel fidelity. |
| **TD-05** | 3D uPVC Explorer | Progressive `three` WebGL profile assembly with instant SVG architectural elevation fallback | Zero external `.glb` CDN failures; renders crisp multi-chamber uPVC frame, sash, glass, and handle geometry locally with interactive rotation/zoom/hotspots while falling back cleanly if WebGL is disabled. |
| **TD-06** | Ambient Audio | Original Web Audio API soft acoustic chord synthesis (muted by default) | Complies with licensed/original-only audio rule without shipping heavy unverified MP3 binaries or risking autoplay violations. |
| **TD-07** | Enquiry Delivery | Next.js Route Handler (`/api/enquiry`) + `resend` SDK (`6.42.0`) | Keeps `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` strictly server-side; returns honest HTTP `503` with WhatsApp guidance if environment variables are unconfigured in dev/staging rather than faking delivery. |
| **TD-08** | Reference Image Upload | Explicitly deferred in Phase 1 release | Secure upload requires approved object storage, MIME/magic-byte inspection, and malware scanning; omitted cleanly per Section 14 ("only with an approved secure upload implementation") & Section 16. |
| **TD-09** | Analytics | Implementation-neutral zero-PII event interface (`src/lib/analytics.ts`) | Analytics provider is deferred; prevents unauthorized tracking scripts while keeping instrumentation hooks ready. |
