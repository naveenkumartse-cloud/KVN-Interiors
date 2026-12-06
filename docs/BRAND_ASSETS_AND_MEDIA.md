# Brand Assets and Media — KVN Interiors

## 1. Official Logo Assets (Verified & Preserved)

| Asset File | Source | Dimensions | Usage |
|---|---|---|---|
| `public/brand/kvn-logo-full.jpg` | Exact copy of supplied `media_1796571393635_76b5ef57.jpg` | `1024 x 341` | Footer architectural brand plate, Open Graph brand card |
| `public/brand/kvn-logo-header.png` | Exact lossless crop of supplied artwork (`y: 55..262`, zero color/proportion change) | `~920 x 207` | Header compact lockup (symbol + `KVN INTERIOR` wordmark without tagline) |

## 2. Photography & Visual Storytelling Assets (Illustrative Placeholders)

Because genuine KVN completed project photographs and hero shoots are **deferred dependencies**, the site uses custom-generated high-resolution architectural concept visuals stored locally in `public/images/` and explicitly identified in the data layer (`provenance: 'illustrative-placeholder'`) and unobtrusively noted in portfolio/showcase metadata so visitors are never misled into believing illustrative scenes are photographed KVN site handovers.

### Required Asset Inventory

| Asset Path | Subject & Scene | Aspect / Crops | Page Usage |
|---|---|---|---|
| `public/images/hero-interiors.png` | Warm luxury contemporary Indian residence living room, timber louvers, warm daylight, navy & brass accents | Desktop `16:9` + Mobile center-weighted crop | Homepage Hero Slide 1 |
| `public/images/hero-upvc.png` | Floor-to-ceiling sleek white/charcoal architectural uPVC sliding doors opening onto sunlit verandah | Desktop `16:9` + Mobile center-weighted crop | Homepage Hero Slide 2, `/upvc-windows-doors` Hero |
| `public/images/hero-kitchen.png` | Bespoke matte modular kitchen with warm oak cabinetry, quartz island, concealed lighting | Desktop `16:9` + Mobile center-weighted crop | Homepage Hero Slide 3, `/interiors` Hero |
| `public/images/showcase-interiors.png` | Editorial interior space planning & wardrobe/living joinery composition | `4:3` / `4:5` | Dual Showcase, `/services`, `/interiors` |
| `public/images/showcase-upvc.png` | Architectural uPVC casement & sliding window installation with crisp corner seals | `4:3` / `4:5` | Dual Showcase, `/services`, `/upvc-windows-doors` |
| `public/images/portfolio-living.png` | Contemporary residential living & dining renovation | `16:10` | Portfolio & Detail Showcase |
| `public/images/portfolio-kitchen.png` | L-shaped & island modular kitchen craftsmanship | `16:10` | Portfolio & Detail Showcase |
| `public/images/portfolio-bedroom.png` | Calm master suite with space-planned wardrobe & warm lighting | `16:10` | Portfolio & Detail Showcase |
| `public/images/portfolio-commercial.png` | Compact modern boutique studio / office interior renovation | `16:10` | Portfolio & Detail Showcase |
| `public/images/portfolio-upvc-villa.png` | Residential uPVC multi-track sliding doors & corner glazing | `16:10` | Portfolio & Detail Showcase |
| `public/images/portfolio-upvc-casement.png` | Architectural uPVC casement windows framing natural garden light | `16:10` | Portfolio & Detail Showcase |
| `public/images/about-studio.png` | Material flat-lay & architectural studio desk (wood veneers, stone swatches, uPVC section sample) | `4:5` | About KVN Story (`/`, `/about`) |
| `public/images/designer-guide.png` | Stylized realistic miniature 3D Indian male architectural interior designer (age ~32, trimmed beard, side-part hair, ivory shirt, charcoal trousers) | `1:1` / `4:5` | Selective Miniature Studio Guide fallback & showcase |

## 3. Deferred Client Asset Replacement Checklist

When the client supplies real media, each path above acts as a 1:1 drop-in replacement in `src/data/media.ts` and `src/data/projects.ts` with `provenance` updated to `'client-verified'`.
