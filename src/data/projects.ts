import { SITE_MEDIA, type MediaAsset } from "./media";

export type ProjectCategory = "interiors" | "upvc";

export type ProjectSubcategory =
  | "Modular Kitchens"
  | "Living & Bedrooms"
  | "Commercial Renovations"
  | "Sliding & Patio Systems"
  | "Casement & Fixed Frames";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  subcategory: ProjectSubcategory;
  spaceContext: string;
  summary: string;
  narrative: string;
  scopePoints: readonly string[];
  heroImage: MediaAsset;
  galleryImages: readonly MediaAsset[];
  featured: boolean;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    slug: "warm-oak-modular-kitchen-study",
    title: "Warm Oak & Quartz Modular Kitchen",
    category: "interiors",
    categoryLabel: "Home Interiors",
    subcategory: "Modular Kitchens",
    spaceContext: "Modular Kitchen & Pantry Planning",
    summary:
      "Handleless upper cabinetry, natural oak lower units, and an island prep zone built for calm daily cooking.",
    narrative:
      "Disciplined kitchen zoning separates cooking, prep, and tall pantry storage while preserving uncluttered worktops. Matte alabaster upper units and warm wood grain balance utility with natural daylight.",
    scopePoints: [
      "Ergonomic modular kitchen zoning",
      "Tall pantry & integrated appliance layout",
      "Warm neutral matte & wood finish pairing",
      "Layered under-cabinet task lighting",
    ],
    heroImage: SITE_MEDIA.portfolioKitchen,
    galleryImages: [SITE_MEDIA.portfolioKitchen, SITE_MEDIA.heroKitchen],
    featured: true,
  },
  {
    slug: "garden-courtyard-upvc-sliding-doors",
    title: "Courtyard uPVC Multi-Track Sliding Doors",
    category: "upvc",
    categoryLabel: "uPVC Windows & Doors",
    subcategory: "Sliding & Patio Systems",
    spaceContext: "Terrace & Verandah Openings",
    summary:
      "Full-height uPVC sliding glass doors connecting living spaces to garden light without swinging door clearance.",
    narrative:
      "Tailored for wide verandah and patio spans, multi-track uPVC sliding doors bring generous natural light indoors while keeping furniture layouts unobstructed along the room perimeter.",
    scopePoints: [
      "Multi-track sliding frame alignment",
      "Clear daylight glass sightlines",
      "Clean perimeter sealing & track fitting",
      "Flush indoor-to-verandah transitions",
    ],
    heroImage: SITE_MEDIA.portfolioUpvcVilla,
    galleryImages: [SITE_MEDIA.portfolioUpvcVilla, SITE_MEDIA.heroUpvc],
    featured: true,
  },
  {
    slug: "calm-living-dining-space-renovation",
    title: "Alabaster & Timber Living-Dining Space",
    category: "interiors",
    categoryLabel: "Home Interiors",
    subcategory: "Living & Bedrooms",
    spaceContext: "Living & Dining Interiors",
    summary:
      "Open-plan living and dining layout uniting fluted timber paneling, natural upholstery, and concealed storage.",
    narrative:
      "Proportion and unobstructed walkways guide this living-dining plan. Warm timber wall joinery, soft alabaster surfaces, and tailored furniture placement keep the space welcoming and uncluttered.",
    scopePoints: [
      "Personalized living & dining space planning",
      "Cohesive warm neutral colour selection",
      "Custom media console & wall paneling",
      "Scaled furniture & décor guidance",
    ],
    heroImage: SITE_MEDIA.portfolioLiving,
    galleryImages: [SITE_MEDIA.portfolioLiving, SITE_MEDIA.heroInteriors],
    featured: true,
  },
  {
    slug: "twin-casement-upvc-window-bay",
    title: "Twin Casement uPVC Window Elevation",
    category: "upvc",
    categoryLabel: "uPVC Windows & Doors",
    subcategory: "Casement & Fixed Frames",
    spaceContext: "Casement Window Installation",
    summary:
      "Side-hung casement uPVC windows offering crisp mitered corners, wide airflow, and tidy masonry alignment.",
    narrative:
      "Casement uPVC windows deliver clean architectural framing and generous natural cross-ventilation for bedrooms, studies, and front elevations across new builds and frame replacements.",
    scopePoints: [
      "Accurate site opening measurement",
      "Side-hung casement sash layout",
      "Neat interior reveal & sealing finish",
      "New construction & replacement ready",
    ],
    heroImage: SITE_MEDIA.portfolioUpvcCasement,
    galleryImages: [SITE_MEDIA.portfolioUpvcCasement, SITE_MEDIA.showcaseUpvc],
    featured: false,
  },
  {
    slug: "tailored-master-suite-wardrobes",
    title: "Tailored Master Suite & Fitted Wardrobes",
    category: "interiors",
    categoryLabel: "Home Interiors",
    subcategory: "Living & Bedrooms",
    spaceContext: "Bedroom & Wardrobe Joinery",
    summary:
      "Floor-to-ceiling fitted wardrobes paired with soft ambient headboard lighting and calm bedroom flow.",
    narrative:
      "Full-height fitted storage keeps visual lines clean while maximizing capacity and preserving comfortable walking clearance around the bed.",
    scopePoints: [
      "Full-height fitted wardrobe planning",
      "Clear bedroom circulation zoning",
      "Soft bedside & indirect lighting guidance",
      "Coordinated linen & wood finish tones",
    ],
    heroImage: SITE_MEDIA.portfolioBedroom,
    galleryImages: [SITE_MEDIA.portfolioBedroom, SITE_MEDIA.showcaseInteriors],
    featured: false,
  },
  {
    slug: "boutique-studio-commercial-renovation",
    title: "Boutique Small Commercial Studio",
    category: "interiors",
    categoryLabel: "Home Interiors",
    subcategory: "Commercial Renovations",
    spaceContext: "Small Commercial Interiors",
    summary:
      "Compact reception and consultation lounge upgraded with slatted timber accents and daylight window framing.",
    narrative:
      "Designed for boutique offices, clinics, and consultation studios that welcome clients in a calm, well-organized setting with durable natural-toned finishes.",
    scopePoints: [
      "Compact commercial space planning",
      "Integrated reception & storage cabinetry",
      "Warm timber & durable neutral surfaces",
      "Daylight-oriented seating layout",
    ],
    heroImage: SITE_MEDIA.portfolioCommercial,
    galleryImages: [SITE_MEDIA.portfolioCommercial, SITE_MEDIA.aboutStudio],
    featured: false,
  },
] as const;

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export function getSubcategoriesForCategory(
  category: "all" | ProjectCategory
): ProjectSubcategory[] {
  const source =
    category === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === category);
  return Array.from(new Set(source.map((p) => p.subcategory)));
}

export function filterProjects(
  category: "all" | ProjectCategory,
  subcategory: "all" | ProjectSubcategory
): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((project) => {
    const matchesCategory =
      category === "all" || project.category === category;
    const matchesSubcategory =
      subcategory === "all" || project.subcategory === subcategory;
    return matchesCategory && matchesSubcategory;
  });
}
