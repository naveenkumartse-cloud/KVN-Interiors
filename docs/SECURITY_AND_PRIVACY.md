# Security and Privacy — KVN Interiors

## 1. Threat Model & Attack Surface

Because the website has no user authentication, no database, and no CMS, its primary external input surface is `POST /api/enquiry` and its primary public surface is static/server-rendered pages.

## 2. Enquiry Endpoint Security Controls (`/api/enquiry`)

1. **Request Size Limit:** Reject requests whose `Content-Length` or raw body exceeds `16 KB` (`16384` bytes) with HTTP `413`.
2. **Content-Type Enforcement:** Require `application/json` (`415` otherwise).
3. **Honeypot Protection:** Hidden `website` field (visually hidden + `tabIndex={-1}`, `aria-hidden="true"`, `autoComplete="off"`). If populated by a bot, return silent non-sending rejection (`400` or safe drop without invoking Resend).
4. **Sliding-Window Rate Limiting:** Server-side per-IP limiter (`max 5 submissions per 10 minutes per IP`) using extracted `x-forwarded-for` / `x-real-ip` headers, returning `429 Too Many Requests` with `Retry-After`.
5. **Strict Conditional Zod Validation:**
   - `serviceType`: enum `'interiors' | 'upvc' | 'both'`
   - `name`: trimmed string, `2..100` chars
   - `phone`: sanitized & matched against valid phone digits (`8..15` digits, optional `+` prefix)
   - `email`: optional; if non-empty, validated RFC format (`<= 160` chars)
   - `preferredContact`: `'phone' | 'whatsapp' | 'email'` (if `'email'` chosen, requires valid email)
   - `location`: `2..120` chars
   - `description`: `10..1500` chars
   - Conditional `interiorsDetails` required when `serviceType` is `'interiors'` or `'both'`
   - Conditional `upvcDetails` required when `serviceType` is `'upvc'` or `'both'`
6. **Output Escaping & Injection Prevention:** All user-supplied values formatted into the Resend email HTML template are strictly HTML-entity escaped (`&`, `<`, `>`, `"`, `'`), and `subject` lines strip CR/LF characters (`\r`, `\n`) to prevent header injection.
7. **Secret Management:**
   - `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` live exclusively in server environment variables (`.env.local`, gitignored; `.env.example` documents required keys with placeholder syntax).
   - Zero secrets in `NEXT_PUBLIC_*` variables or client bundles.
8. **Honest Provider Acceptance:** `/api/enquiry` checks the actual `resend.emails.send(...)` response (`error` / `data?.id`). If missing credentials (`!process.env.RESEND_API_KEY || !process.env.ENQUIRY_TO_EMAIL`), returns HTTP `503` explaining that online email delivery is awaiting configuration and offering instant WhatsApp (`+91 76039 22493`).

## 3. HTTP Security Headers (`next.config.ts`)

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## 4. Privacy Commitment

- Zero tracking cookies, zero ad pixels, zero PII sent to any analytics stub.
- `/privacy` documents exact enquiry data usage (used solely to respond to customer project enquiries).
