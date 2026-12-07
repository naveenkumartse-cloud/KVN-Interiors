"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_MEDIA, type MediaAsset } from "@/data/media";

interface RoomHotspot {
  id: string;
  index: string;
  title: string;
  category: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

interface RoomScene {
  id: "kitchen" | "living" | "bedroom";
  label: string;
  image: MediaAsset;
  hotspots: readonly RoomHotspot[];
}

interface FinishDirection {
  id: "oak-alabaster" | "walnut-taupe";
  label: string;
  summary: string;
  swatches: readonly { hex: string; name: string }[];
}

export const INTERIOR_SCENES: readonly RoomScene[] = [
  {
    id: "kitchen",
    label: "Modular Kitchen Zoning",
    image: SITE_MEDIA.heroKitchen,
    hotspots: [
      {
        id: "upper-cabinets",
        index: "01",
        title: "Handleless Upper Cabinetry",
        category: "Storage & Finish",
        detail:
          "Matte upper storage runs cleanly to the ceiling line to reduce visual clutter and avoid dust traps.",
        xPercent: 28,
        yPercent: 24,
      },
      {
        id: "task-lighting",
        index: "02",
        title: "Under-Cabinet Task Lighting",
        category: "Lighting",
        detail:
          "Warm concealed lighting illuminates the main preparation counter directly without harsh overhead glare.",
        xPercent: 32,
        yPercent: 45,
      },
      {
        id: "island-prep",
        index: "03",
        title: "Central Work Island",
        category: "Space Planning",
        detail:
          "Separates food preparation and casual seating from the primary hob line so movement stays unobstructed.",
        xPercent: 52,
        yPercent: 64,
      },
      {
        id: "natural-daylight",
        index: "04",
        title: "Daylight Window Placement",
        category: "Ventilation & Light",
        detail:
          "Aligning kitchen worktops beside uPVC window openings brings natural airflow and clear daytime visibility.",
        xPercent: 80,
        yPercent: 34,
      },
    ],
  },
  {
    id: "living",
    label: "Living & Dining Flow",
    image: SITE_MEDIA.portfolioLiving,
    hotspots: [
      {
        id: "walkway-clearance",
        index: "01",
        title: "Unobstructed Circulation Path",
        category: "Space Planning",
        detail:
          "Furniture is grouped so pathways between entry, seating, and dining remain wide and effortless to navigate.",
        xPercent: 63,
        yPercent: 66,
      },
      {
        id: "timber-joinery",
        index: "02",
        title: "Fluted Timber Media Joinery",
        category: "Material & Colour",
        detail:
          "Warm oak wall paneling grounds the television zone while balancing soft alabaster plaster surfaces.",
        xPercent: 39,
        yPercent: 49,
      },
      {
        id: "dining-zoning",
        index: "03",
        title: "Defined Dining Corner",
        category: "Furniture Guidance",
        detail:
          "Scaled dining seating sits cleanly alongside the open lounge without crowding chair pull-out clearance.",
        xPercent: 78,
        yPercent: 58,
      },
      {
        id: "ceiling-lighting",
        index: "04",
        title: "Layered Indirect Ceiling Light",
        category: "Lighting",
        detail:
          "Recessed cove lighting softens evening transitions without competing with natural daytime light.",
        xPercent: 56,
        yPercent: 18,
      },
    ],
  },
  {
    id: "bedroom",
    label: "Bedroom & Wardrobe Planning",
    image: SITE_MEDIA.portfolioBedroom,
    hotspots: [
      {
        id: "full-height-wardrobe",
        index: "01",
        title: "Full-Height Fitted Wardrobes",
        category: "Storage & Finish",
        detail:
          "Alternating matte laminate and fluted timber doors align flush with ceiling soffits for calm, uninterrupted storage.",
        xPercent: 20,
        yPercent: 45,
      },
      {
        id: "fluted-headboard",
        index: "02",
        title: "Integrated Fluted Headboard Wall",
        category: "Material & Décor",
        detail:
          "Warm timber ribs frame upholstered bedding and floating bedside surfaces cleanly without visual crowding.",
        xPercent: 56,
        yPercent: 56,
      },
      {
        id: "ambient-plinth-light",
        index: "03",
        title: "Low-Glare Evening Plinth Lighting",
        category: "Lighting",
        detail:
          "Concealed under-bed glow provides gentle night-time orientation without bright overhead glare.",
        xPercent: 64,
        yPercent: 78,
      },
      {
        id: "reading-alcove",
        index: "04",
        title: "Daylight Corner & Balcony Access",
        category: "Space Planning",
        detail:
          "Keeping floor-to-ceiling openings free of bulky storage preserves calm morning light and chair clearance.",
        xPercent: 86,
        yPercent: 58,
      },
    ],
  },
] as const;

export const FINISH_DIRECTIONS: readonly FinishDirection[] = [
  {
    id: "oak-alabaster",
    label: "Warm Oak & Matte Alabaster",
    summary:
      "Bright neutral wall tones paired with natural light-grain oak help compact and open rooms reflect Coimbatore daylight gently.",
    swatches: [
      { hex: "#FAF8F5", name: "Matte Alabaster" },
      { hex: "#C8A679", name: "Warm Oak Grain" },
      { hex: "#D6CFC4", name: "Soft Stone" },
      { hex: "#C68401", name: "Brushed Brass Accent" },
    ],
  },
  {
    id: "walnut-taupe",
    label: "Smoked Walnut & Warm Taupe",
    summary:
      "Richer timber tones paired with soft taupe textiles create grounded contrast for living media walls and serene evening rooms.",
    swatches: [
      { hex: "#F2EFEA", name: "Warm Limestone" },
      { hex: "#5C4332", name: "Smoked Walnut" },
      { hex: "#9E9589", name: "Muted Taupe" },
      { hex: "#012549", name: "Deep Indigo Contrast" },
    ],
  },
] as const;

export function InteriorHotspotExplorer() {
  const [sceneId, setSceneId] = useState<"kitchen" | "living" | "bedroom">(
    "kitchen"
  );
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    INTERIOR_SCENES[0]!.hotspots[0]!.id
  );
  const [finishId, setFinishId] = useState<"oak-alabaster" | "walnut-taupe">(
    "oak-alabaster"
  );

  const activeScene =
    INTERIOR_SCENES.find((scene) => scene.id === sceneId) ?? INTERIOR_SCENES[0]!;
  const activeHotspot =
    activeScene.hotspots.find((h) => h.id === activeHotspotId) ??
    activeScene.hotspots[0]!;
  const activeFinish =
    FINISH_DIRECTIONS.find((f) => f.id === finishId) ?? FINISH_DIRECTIONS[0]!;

  const handleSceneChange = (nextSceneId: "kitchen" | "living" | "bedroom") => {
    const target = INTERIOR_SCENES.find((s) => s.id === nextSceneId);
    setSceneId(nextSceneId);
    if (target?.hotspots[0]) {
      setActiveHotspotId(target.hotspots[0].id);
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden">
      {/* Room Scene Switcher Header */}
      <div className="px-5 md:px-7 py-4 border-b border-[#E2E5EA] flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5]">
        <div
          role="tablist"
          aria-label="Choose interior room to explore"
          className="flex flex-wrap gap-2"
        >
          {INTERIOR_SCENES.map((scene) => {
            const selected = scene.id === activeScene.id;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSceneChange(scene.id)}
                className={`min-h-[42px] px-4 text-xs md:text-sm font-medium rounded-sm border transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#012549] text-white border-[#012549]"
                    : "bg-[#FFFFFF] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#4B5563]">
          Explore key layout and storage decisions
        </span>
      </div>

      {/* Main Image + Synced Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-[#F4F5F7] overflow-hidden">
          <Image
            src={activeScene.image.src}
            alt={activeScene.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#012549]/10 pointer-events-none"
          />

          {/* Interactive Spatial Pins */}
          {activeScene.hotspots.map((spot) => {
            const isSelected = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Inspect ${spot.index}: ${spot.title}`}
                onClick={() => setActiveHotspotId(spot.id)}
                style={{
                  left: `${spot.xPercent}%`,
                  top: `${spot.yPercent}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0B429] ${
                  isSelected ? "scale-110 z-20" : "hover:scale-105 z-10"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 shadow-md tabular-nums transition-colors ${
                    isSelected
                      ? "bg-[#C68401] text-white border-white"
                      : "bg-[#012549] text-white border-white/90 hover:bg-[#001B36]"
                  }`}
                >
                  {spot.index}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail Inspector & Material Guidance */}
        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#E2E5EA]">
          <div className="space-y-5">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Room design elements"
            >
              {activeScene.hotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`min-h-[40px] px-3 text-xs font-medium rounded-sm border transition-colors tabular-nums cursor-pointer ${
                      isSelected
                        ? "bg-[#012549] text-white border-[#012549]"
                        : "bg-[#FAF8F5] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                    }`}
                  >
                    {spot.index}. {spot.title}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-5 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A6500]">
                {activeHotspot.category}
              </span>
              <h3 className="font-display text-2xl text-[#012549]">
                {activeHotspot.title}
              </h3>
              <p className="text-sm md:text-[0.9375rem] text-[#4B5563] leading-relaxed">
                {activeHotspot.detail}
              </p>
            </div>

            {/* Colour & Finish Pairing Guidance */}
            <div className="pt-2 border-t border-[#E2E5EA] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#012549]">
                  Finish Direction Guidance
                </span>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Compare colour direction">
                  {FINISH_DIRECTIONS.map((dir) => {
                    const active = dir.id === activeFinish.id;
                    return (
                      <button
                        key={dir.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFinishId(dir.id)}
                        className={`min-h-[32px] px-2.5 text-[11px] font-medium rounded-sm border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#012549] text-white border-[#012549]"
                            : "bg-[#FFFFFF] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                        }`}
                      >
                        {dir.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {activeFinish.swatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    title={swatch.name}
                    className="flex items-center gap-1.5 text-[11px] text-[#4B5563]"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: swatch.hex }}
                      className="w-5 h-5 rounded-sm border border-[#E2E5EA] inline-block shrink-0"
                    />
                    <span className="hidden sm:inline">{swatch.name}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#4B5563] leading-relaxed">
                {activeFinish.summary}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E5EA] flex items-center justify-between gap-4">
            <span className="text-xs text-[#4B5563]">
              Concepts tailored to your floor plan
            </span>
            <Link
              href="/contact?service=interiors"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#012549] hover:text-[#9A6500] min-h-[40px]"
            >
              <span>Discuss Your Space</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
