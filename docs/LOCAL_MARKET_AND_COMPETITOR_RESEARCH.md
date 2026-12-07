# Local Market and Competitor Research — Coimbatore, Tamil Nadu

**Inspection Date:** 2026-12-07  
**Method:** Live browser inspection (`1440x900` desktop & `390x844` mobile) for 5 primary URLs + verified search check for entities without comparable standalone web URLs.  
**Important Rule:** Only directly observed behaviors are recorded below. No unvisited pages or unverified features are assumed.

---

## 1. Inspected Websites Summary

| Business | Category | Official URL Inspected | Live Status | Key Strengths Observed | Directly Observed Weaknesses / Risks |
|---|---|---|---|---|---|
| **Anandnivash** | Interiors | `https://www.anandnivash.com/` | HTTP 200 (Nginx default page only) | Domain resolves | **No live website** — renders only `"Welcome to nginx!"` on desktop & mobile |
| **Wood Purple Interiors** | Interiors | `https://woodpurpleinteriors.com/` | HTTP 200 (`/`, `/gallery/`, `/residential/`, `/contact-us/`) | `5.0` Google Reviews widget (`277 reviews`), phone CTA (`+91 95854 07777`), floating WhatsApp, filterable `/gallery/` | **Blank mobile hero** (`390x844` hides desktop hero leaving blank screen); gallery cards link to `#` with zero project-detail depth; sparse `/residential/` copy; inconsistent name (`Wood Purple` vs `Purple Wood`) |
| **DesignCafe (Coimbatore)** | Interiors | `https://www.designcafe.com/` & `/cities/interior-designers-coimbatore/` | HTTP 200 | Rich conversion funnels (Cost Calculators, starting prices, R.S. Puram Experience Centre details, room-by-room `/recent-projects-completed/`, local Coimbatore reviews & FAQs, sticky mobile action bar) | Heavy scripts slow initial load & emit console/CSP errors; minor desktop header wrap and promo badge overlap |
| **ELBUILD** | uPVC & Aluminium | `https://elbuild.in/` & `/our-works/` | HTTP 200 | Transparent starting rate (`Rs. 500/sq ft`), `/our-works/` lists client names, locations & costs (`₹25k–₹60k`), factory + showroom locations in Coimbatore, 3-step service flow | **Severe visual defect:** dark navy vertical block overlaps hero & estimation section on desktop & mobile; JS syntax error in console; misuses `<h1>` for phone number; **no WhatsApp link** found |
| **Chendur uPVC** | uPVC | `https://www.cmfabindia.com/` (`services.php`, `gallery.php`, `casementwindows.php`, `contact.php`) | HTTP 200 | Extensive product categorization & profile drawing pages, desktop above-the-fold `"Book a Call Today"` form, pre-filled WhatsApp CTA (`+91 7397732555`), 55-image categorized gallery | **Broken mobile layout:** mobile nav button hidden, cropped hero, horizontal overflow, low-contrast washed-out form; missing CSS/JS assets causing console 404/TypeErrors; white hero text over bright photos |

## 2. Verification of Non-Primary Entities (Search-Verified Only)

- **Minn Interiors:** Coimbatore listing (`R.S. Puram`) focused on PVC/aluminum modular kitchens and wardrobes; no standalone modern architectural portfolio web platform verified as a primary web design benchmark.
- **REDME INTERIO:** Coimbatore (`Peelamedu`) listings referencing `redmeinterio.net` / `interiorredme.in` for home interiors, renovations, and modular kitchens.
- **SARA UPVC Window Repair & Service Works:** Local business listings (`Justdial` / `PureLocal` / `Wheree`) focused on uPVC repair and maintenance around R.S. Puram / Selvapuram; no comparable full product showcase website found.
- **Sliding Groups:** Coimbatore (`Edayarpalayam / Vadavalli Road`) listing referencing `slidinggroups.in` for uPVC windows, doors, and interiors.

*Limitation:* Directory listings do not constitute live UX audits; only the 5 directly browser-inspected sites are evaluated for UI/UX benchmarks.

## 3. Evidence-Backed Opportunities for KVN Interiors

1. **Unified Interiors + uPVC Presentation:** Most local players specialize in *either* interiors (`Wood Purple`, `DesignCafe`) *or* uPVC fabrication (`ELBUILD`, `Chendur`). KVN Interiors can present **both disciplines cleanly under one roof** without overwhelming visitors.
2. **Mobile Reliability & Visual Contrast:** Multiple local competitors (`Wood Purple`, `ELBUILD`, `Chendur`) exhibited severe mobile layout breakage, overlapping blocks, or low-contrast forms in live browser testing. Delivering **0px overflow, fast LCP, crisp contrast, and accessible mobile controls** immediately elevates perceived trustworthiness.
3. **Interactive Customer Education Without Spec Inflation:** Local uPVC sites list static category links or profile drawings; none inspected offered a calm, interactive 3D opening demonstration explaining *Sliding vs. Casement* operation. Likewise, an accessible **Interior & Kitchen Hotspot Explorer** helps homeowners understand space planning and kitchen zoning visually.
4. **Working Project Detail Pages + Friction-Free WhatsApp & Conditional Form:** Fixing the dead-end `#` gallery pattern (`Wood Purple`) with dedicated `/portfolio/[slug]` routes, plus offering a conditional Interiors/uPVC form alongside direct WhatsApp (`+91 76039 22493`, missing on `ELBUILD`), creates a measurably cleaner customer path.
