export type MediaProvenance = "client-verified" | "illustrative-placeholder";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  provenance: MediaProvenance;
  subject: string;
}

export const BRAND_ASSETS = {
  logoFull: {
    src: "/brand/kvn-logo-full.jpg",
    alt: "KVN INTERIOR — UPVC Windows & Installation, Modular Kitchen, Home Interiors",
    width: 1024,
    height: 341,
  },
  logoHeader: {
    src: "/brand/kvn-logo-header.png",
    alt: "KVN INTERIOR",
    width: 935,
    height: 215,
  },
} as const;

export const SITE_MEDIA = {
  heroInteriors: {
    src: "/images/hero-interiors.jpg",
    alt: "Warm luxury contemporary living room featuring fluted oak paneling, travertine table, and soft daylight curtains",
    width: 1600,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Home Interiors",
  },
  heroUpvc: {
    src: "/images/hero-upvc.jpg",
    alt: "Architectural white uPVC sliding glass doors opening a contemporary living space onto a sunlit garden verandah",
    width: 1600,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "uPVC Windows & Doors",
  },
  heroKitchen: {
    src: "/images/hero-kitchen.jpg",
    alt: "Bespoke modular kitchen with matte off-white and natural oak cabinetry, veined stone island, and warm recessed lighting",
    width: 1600,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Customized Interior Solutions",
  },
  showcaseInteriors: {
    src: "/images/showcase-interiors.jpg",
    alt: "Editorial residence interior highlighting bespoke wooden joinery, balanced proportions, and warm daylight",
    width: 1200,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Home Interiors & Modular Kitchen",
  },
  showcaseUpvc: {
    src: "/images/showcase-upvc.jpg",
    alt: "Installed architectural uPVC casement and sliding windows framing greenery with clean mitered profiles",
    width: 1200,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "uPVC Windows & Doors / Installation",
  },
  aboutStudio: {
    src: "/images/about-studio.jpg",
    alt: "Interior design studio material curation featuring natural timber veneer, stone sample, brass hardware, and uPVC frame section",
    width: 1000,
    height: 1250,
    provenance: "illustrative-placeholder" as const,
    subject: "Studio Materiality",
  },
  portfolioLiving: {
    src: "/images/portfolio-living.jpg",
    alt: "Contemporary residence living and dining interior with clean timber cabinetry and warm alabaster surfaces",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Living & Dining Renovation",
  },
  portfolioKitchen: {
    src: "/images/portfolio-kitchen.jpg",
    alt: "Ergonomic L-shaped modular kitchen with tall storage units, warm wood cabinetry, and stone countertop",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Modular Kitchen Study",
  },
  portfolioBedroom: {
    src: "/images/portfolio-bedroom.jpg",
    alt: "Calm master suite featuring full-height fitted wardrobes, subtle headboard illumination, and warm neutral tones",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Bedroom & Wardrobe Space Planning",
  },
  portfolioCommercial: {
    src: "/images/portfolio-commercial.jpg",
    alt: "Compact modern boutique studio interior renovation with wood slat acoustic paneling and daylight glazing",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "Small Commercial Renovation",
  },
  portfolioUpvcVilla: {
    src: "/images/portfolio-upvc-villa.jpg",
    alt: "Multi-track uPVC sliding patio doors connecting an indoor lounge seamlessly to an outdoor terrace",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "uPVC Patio Sliding Doors",
  },
  portfolioUpvcCasement: {
    src: "/images/portfolio-upvc-casement.jpg",
    alt: "Double casement uPVC windows installed in a bright residential alcove with crisp weather-sealed frames",
    width: 1440,
    height: 900,
    provenance: "illustrative-placeholder" as const,
    subject: "uPVC Casement Windows",
  },
} satisfies Record<string, MediaAsset>;
