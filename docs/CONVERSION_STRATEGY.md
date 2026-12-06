# Conversion Strategy — KVN Interiors

## 1. Conversion Objectives

- **Primary Conversion:** Genuine customer enquiry submitted via `/contact` (routed cleanly by service type: Home Interiors, uPVC Windows & Doors, or Both) and delivered reliably via Resend.
- **Secondary Conversion:** Direct customer-initiated WhatsApp conversation (`https://wa.me/917603922493`) or direct telephone call (`tel:+917603922493`).
- **Supporting Micro-Conversions:**
  - Service pillar discovery (`/interiors`, `/upvc-windows-doors`, `/services`)
  - Portfolio exploration (`/portfolio`, `/portfolio/[slug]`)
  - Studio visit discovery (Google Maps directions to Marudhamalai Adivaram, Coimbatore)

## 2. CTA Hierarchy Across the Site

| Tier | Label & Action | Visual Treatment | Placement |
|---|---|---|---|
| **Tier 1 (Primary)** | `Book a Consultation` / `Request a Consultation` → `/contact` (or prefilled query `?service=interiors` / `?service=upvc`) | Solid `#012549` fill (`#FFFFFF` text) on light surfaces; Solid `#FFFFFF` fill (`#012549` text) on dark navy surfaces | Header right CTA, Hero slide 1–3 primary button, Bottom CTA bands |
| **Tier 2 (Secondary)** | `WhatsApp Us` → `https://wa.me/917603922493` (with context prefill) | Crisp `1px` architectural outline with WhatsApp/Message icon | Contact page, Hero/CTA secondary action, Mobile sticky contact bar |
| **Tier 3 (Discovery)** | `Explore Home Interiors`, `Explore uPVC Systems`, `View Portfolio` | Editorial text-link with animated hairline arrow (`→`) or subtle secondary outline | Service showcase cards, Portfolio links |

## 3. Friction Reduction & Smart Conditional Form Design

- **Progressive Disclosure:** Visitors first choose `Service Area` (`Home Interiors & Modular Kitchen`, `uPVC Windows & Doors`, or `Both`). Only fields relevant to that selection appear, preventing cognitive overload.
- **Minimal Required Fields:** Only `Name`, `Phone Number`, `Location`, and `Requirement / Description` (plus conditional type selection) are required. `Email` is explicitly optional.
- **Mobile Keyboard Optimization:** `type="tel"` + `inputMode="tel"` on Phone; `type="email"` + `inputMode="email"` on Email.
- **Honest Validation & Recovery:** Inline field-level validation messages right beside each control, focus moved cleanly on submit errors, and clear error recovery offering direct WhatsApp fallback if email provider delivery is unavailable.
- **Zero Dark Patterns:** No fake countdown timers, no exit-intent popups, no mandatory newsletter gates, no misleading "instant instant quote" promises.

## 4. Trust Signals (100% Verified)

- Exact supplied `KVN INTERIOR` brand identity.
- Physical Coimbatore studio address (`No.18, SJ Garden, IOB Colony, Marudhamalai Adivaram, Coimbatore, Tamil Nadu 641046`).
- Transparent working hours (`Monday – Saturday, 10:00 AM – 7:00 PM`).
- Transparent 4-stage working process.
- Honest transparency regarding illustrative portfolio photography and awaiting verified client testimonials (builds long-term credibility rather than eroding trust with stock fakes).

## 5. Privacy-Safe Conversion Analytics Specification (Provider Deferred)

No analytics SDK is installed without owner approval. Instead, a lightweight, implementation-neutral typed analytics event dispatcher (`src/lib/analytics.ts`) is prepared with zero-PII event contracts:
- `page_view` (`{ route }`)
- `service_explore` (`{ service: 'interiors' | 'upvc' | 'combined' }`)
- `portfolio_engage` (`{ action: 'filter' | 'load_more' | 'view_project', category, slug? }`)
- `cta_click` (`{ location, label, destination }`)
- `whatsapp_click` (`{ location, context }`)
- `form_start` (`{ serviceType }`)
- `form_validation_error` (`{ fieldCount }`)
- `enquiry_submitted` (`{ serviceType }` — fired **strictly** after HTTP 200 confirmed acceptance from `/api/enquiry`, never on client click, and never containing name, phone, email, or message text).
