export interface BusinessCapability {
  id: string;
  title: string;
  summary: string;
  category: "interiors" | "upvc" | "both";
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export const BUSINESS = {
  name: "KVN Interiors",
  logoWordmark: "KVN INTERIOR",
  logoTagline: "UPVC WINDOWS & INSTALLATION | MODULAR KITCHEN | HOME INTERIORS",
  phoneDisplay: "+91 76039 22493",
  phoneHref: "tel:+917603922493",
  whatsappNumber: "917603922493",
  whatsappDisplay: "+91 76039 22493",
  address: {
    line1: "No.18, SJ Garden, IOB Colony",
    line2: "Marudhamalai Adivaram",
    city: "Coimbatore",
    state: "Tamil Nadu",
    postalCode: "641046",
    country: "India",
    full: "No.18, SJ Garden, IOB Colony, Marudhamalai Adivaram, Coimbatore, Tamil Nadu 641046, India",
  },
  hours: {
    days: "Monday – Saturday",
    time: "10:00 AM – 7:00 PM",
    closed: "Sunday",
    summary: "Monday – Saturday, 10:00 AM – 7:00 PM",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.18+SJ+Garden+IOB+Colony+Marudhamalai+Adivaram+Coimbatore+Tamil+Nadu+641046+India",
} as const;

export function buildWhatsAppHref(contextMessage?: string): string {
  const defaultMsg =
    "Hello KVN Interiors, I would like to discuss an interior design or uPVC windows & doors requirement.";
  const text = encodeURIComponent(contextMessage ?? defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export const SERVICE_PILLARS = [
  {
    id: "interiors",
    index: "01",
    title: "Home Interiors & Modular Kitchen",
    shortTitle: "Home Interiors",
    href: "/interiors",
    summary:
      "Personalized interior design, ergonomic modular kitchens, thoughtful space planning, colour selection, furniture and décor guidance, and complete renovations for homes and small commercial spaces.",
    highlights: [
      "Personalized interior design",
      "Modular kitchen planning & cabinetry",
      "Space planning & circulation flow",
      "Colour selection, furniture & décor guidance",
      "Home and small commercial renovations",
    ],
  },
  {
    id: "upvc",
    index: "02",
    title: "uPVC Windows & Doors / Installation",
    shortTitle: "uPVC Windows & Doors",
    href: "/upvc-windows-doors",
    summary:
      "Architectural uPVC window and door supply and clean site installation tailored to new builds and frame replacements across residences and small commercial spaces.",
    highlights: [
      "Sliding & multi-track window and door systems",
      "Casement, fixed glazing & ventilator openings",
      "New installation & existing frame replacement",
      "Site measurement and clean fitting execution",
    ],
  },
] as const;

export const CONFIRMED_CAPABILITIES: readonly BusinessCapability[] = [
  {
    id: "personalized-design",
    title: "Personalized Interior Design",
    summary:
      "Layouts, storage, and material palettes shaped around how your household or team actually lives and moves each day.",
    category: "interiors",
  },
  {
    id: "modular-kitchen",
    title: "Modular Kitchen Systems",
    summary:
      "Functional kitchen zones balancing durable worktops, organized tall units, clean hardware lines, and everyday ease of maintenance.",
    category: "interiors",
  },
  {
    id: "space-planning",
    title: "Space Planning",
    summary:
      "Proportion-first room zoning that unlocks natural daylight, smooth circulation, and clutter-free built-in storage.",
    category: "interiors",
  },
  {
    id: "colour-selection",
    title: "Colour Selection",
    summary:
      "Cohesive wall, veneer, laminate, and textile tonal pairings tested under natural daylight and evening illumination.",
    category: "interiors",
  },
  {
    id: "furniture-decor",
    title: "Furniture & Décor Guidance",
    summary:
      "Scaled furniture placement, lighting layering, and restrained finishing touches that complete the room without visual noise.",
    category: "interiors",
  },
  {
    id: "renovations",
    title: "Home & Small Commercial Renovations",
    summary:
      "Thoughtful spatial upgrades for existing residences, compact offices, clinics, and boutique commercial environments.",
    category: "both",
  },
  {
    id: "upvc-installation",
    title: "uPVC Windows & Doors / Installation",
    summary:
      "Tailored measurement, profile selection, and neat site installation for new constructions or frame replacements.",
    category: "upvc",
  },
] as const;

export const WORKING_PROCESS: readonly ProcessStage[] = [
  {
    step: "01",
    title: "Consultation & Site Study",
    description:
      "Share your floor plan or invite us to inspect the site in Coimbatore. We listen to your requirements, room priorities, and practical constraints.",
  },
  {
    step: "02",
    title: "Space Planning & Material Curation",
    description:
      "We organize spatial layouts, kitchen ergonomics, colour directions, or uPVC window and door typologies suited to your openings and daylight.",
  },
  {
    step: "03",
    title: "Precision Detailing & Coordination",
    description:
      "Measurements, cabinetry proportions, and fenestration clearances are finalized before fabrication and material preparation begin.",
  },
  {
    step: "04",
    title: "Clean Installation & Handover",
    description:
      "Focused on-site installation by dedicated teams so joinery alignments, hardware operation, and window seals finish cleanly.",
  },
] as const;

export const WHY_CHOOSE_KVN = [
  {
    title: "Unified Interiors & Fenestration",
    detail:
      "Coordinate interior joinery, lighting, and uPVC window or door openings with one studio instead of juggling disconnected vendors.",
  },
  {
    title: "Tailored to Each Space",
    detail:
      "Every home and small commercial space is planned around real room proportions, natural light, and daily routines—never a rigid template.",
  },
  {
    title: "Direct Coimbatore Studio Access",
    detail:
      "Reach our Marudhamalai Adivaram studio directly by phone, WhatsApp, or in person Monday through Saturday.",
  },
] as const;
