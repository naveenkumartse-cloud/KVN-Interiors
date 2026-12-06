# Page Visual, Media Art Direction & Conversion Map — KVN Interiors

## 1. Page-by-Page Narrative, Character Placement & Conversion Mapping

| Route | Business Purpose | Character Presence | Primary CTA | Secondary CTA |
|---|---|---|---|---|
| `/` | Complete 6-act KVN narrative from discovery to enquiry | Hero opening (`HeroDesignerStage`) + Sticky 3-Scene Process (`StudioDesignerGuide`) | `Book a Consultation` (`/contact`) | `WhatsApp +91 76039 22493` / `Explore Portfolio` |
| `/services` | Clear comparison of Home Interiors & uPVC divisions | None (photography & capabilities compare side-by-side) | `Explore Home Interiors` / `Explore uPVC Systems` | `Enquire` |
| `/interiors` | Showcase personalized design, space planning & modular kitchens | Dedicated `StudioDesignerGuide` (`Space Planning` & `Modular Kitchen`) | `Plan Your Home Interiors` (`/contact?service=interiors`) | `View Portfolio` |
| `/upvc-windows-doors` | Showcase uPVC sliding/casement systems & site fitting | Dedicated `StudioDesignerGuide` (`uPVC Openings`) + `UpvcProfileViewer` 3D explorer | `Enquire for uPVC Installation` (`/contact?service=upvc`) | `View Portfolio` |
| `/portfolio` | Visual evidence of Interiors & uPVC projects | **None** (zero distraction from project photography) | `View Project` (`/portfolio/[slug]`) | `Request Consultation` |
| `/portfolio/[slug]` | Full-screen visual gallery + Lightbox + verified scope | **None** | `Enquire About This Service` | `Back to Portfolio` / Related |
| `/about` | Coimbatore studio identity, capabilities & process | Optional studio materiality portrait | `Book Studio Consultation` | `Google Maps` |
| `/contact` | Smart conditional enquiry conversion | Compact studio welcome cue beside form | `Submit Enquiry` (`POST /api/enquiry`) | `Chat on WhatsApp` / Call |
| `/privacy`, `/terms`, `404` | Trust transparency & navigation recovery | None | Return Home / Contact | — |

## 2. Image & Media Art Direction Matrix

| Asset (`public/images/`) | Page & Section | Business Message | Subject & Composition | Lighting & Format | Desktop / Mobile Crop & Priority | Alt Text & Provenance |
|---|---|---|---|---|---|---|
| `hero-interiors.jpg` | `/` Hero Slide 1 | Bespoke warm luxury living spaces | Contemporary living room, fluted oak, travertine (`16:9` JPG) | Warm morning daylight; `priority` LCP | Desktop center; Mobile `58% 50%` | Descriptive alt (`src/data/media.ts`); Development visual pending client site photography |
| `hero-upvc.jpg` | `/` Slide 2, `/upvc-windows-doors` Hero | Daylight-framed uPVC sliding doors | Floor-to-ceiling white uPVC doors opening to garden (`16:9` JPG) | Bright natural garden daylight; lazy on `/`, `priority` on uPVC | Center-weighted | Descriptive alt; Development visual |
| `hero-kitchen.jpg` | `/` Slide 3, `/interiors` Hero | Ergonomic oak & matte modular kitchen | Island + handleless upper cabinetry (`16:9` JPG) | Warm under-cabinet & side daylight; lazy on `/`, `priority` on `/interiors` | Desktop center; Mobile `55% 50%` | Descriptive alt; Development visual |
| `showcase-interiors.jpg` | `/` DualShowcase, `/services` | Interior space planning & joinery | Living-dining room with oak cabinetry (`4:3` JPG) | Soft warm daylight; lazy | `4:3` preserved | Descriptive alt; Development visual |
| `showcase-upvc.jpg` | `/` DualShowcase, `/services` | Casement & sliding window precision | White uPVC casement bay framing greenery (`4:3` JPG) | Morning light; lazy | `4:3` preserved | Descriptive alt; Development visual |
| `about-studio.jpg` | `/` AboutStoryBand, `/about` | Tactile materiality & Coimbatore craft | Flat-lay: oak veneer, travertine, brass pull, uPVC section (`3:4` JPG) | Soft window light; lazy on `/`, `priority` on `/about` | `4:5` portrait crop | Descriptive alt; Development visual |
| `designer-guide.jpg` | Static fallback for 3D Diorama & `/contact` cue | Consistent miniature studio designer | Indian male ~32, ivory shirt, charcoal trousers (`1:1` JPG) | Studio softbox; lazy | `1:1` center | Descriptive alt; Development visual |
| `portfolio-*.jpg` (6 files) | `/` ProjectShowcase, `/portfolio`, `/portfolio/[slug]` | Category-specific showcase evidence | Kitchen, patio sliding, living, casement, bedroom, commercial (`16:9` JPG) | Natural architectural lighting; `priority` on `[slug]` | `16:10` / `16:9` preserved | Descriptive alt; Development showcase pending client photos |
