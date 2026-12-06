# Brand and Design System — KVN Interiors

## 1. Brand Identity & Logo Integrity

- **Official Business Name:** KVN Interiors
- **Logo Wordmark:** `KVN INTERIOR`
- **Supplied Artwork:** `media_1796571393635_76b5ef57.jpg` (`1024 x 341` px).
- **Logo Usage Rules:**
  - Never recreate, redraw as SVG, recolour, stretch, drop-shadow, or distort the supplied artwork.
  - **Header Lockup:** Clean lossless crop containing only the window-and-kitchen architectural symbol + vertical gold rule + `KVN INTERIOR` wordmark (without the bottom tagline), displayed on a crisp white/ivory header surface matching the artwork's white ground.
  - **Footer Lockup:** Full original artwork including the tagline `UPVC WINDOWS & INSTALLATION | MODULAR KITCHEN | HOME INTERIORS`, displayed inside a clean architectural white emblem plate so the exact navy/gold tones render with 100% fidelity.

## 2. Color Palette (Extracted & Verified Against Supplied Logo)

Exact pixel sampling of the uploaded original logo yielded:
- **Primary Navy (`--kvn-navy`):** `#012549` (sampled median `#012549` / `#01274B`, closely aligned with indicative `#06294B`).
- **Primary Navy Deep (`--kvn-navy-deep`):** `#001B36` (hover/active & deep architectural bands).
- **Secondary Burnished Gold (`--kvn-gold`):** `#C68401` (sampled median `#C68401` / `#C88503`, closely aligned with indicative `#C68A0B`).
- **Gold Accent Text Safe (`--kvn-gold-ink`):** `#9A6500` (darkened for ≥4.5:1 contrast when gold text appears on `#FFFFFF` or `#FAF8F5`!).
- **Pure Gallery White (`--kvn-white`):** `#FFFFFF`
- **Warm Alabaster (`--kvn-alabaster`):** `#FAF8F5` (primary editorial light ground — Warm Luxury warmth without looking beige/dated).
- **Soft Architectural Grey (`--kvn-surface`):** `#F4F5F7` (secondary surface / section contrast).
- **Stone Hairline (`--kvn-border`):** `#E2E5EA` (subtle 1px architectural dividers).
- **Charcoal Ink (`--kvn-ink`):** `#141920` (primary body copy on light backgrounds, contrast > 16:1).
- **Slate Secondary (`--kvn-muted`):** `#4B5563` (secondary captions & metadata on light backgrounds, contrast > 7:1).

**Gold Restraint Rule:** Gold (`#C68401`) is reserved strictly for fine architectural hairlines, active tab indicators, subtle eyebrow rules, and selective high-priority accents — never flooded as large background fills or loud gradients.

## 3. Typography System

- **Display & Headings:** `Bodoni Moda` (`next/font/google`, weights `400, 500, 600, 700`, normal & italic) — editorial luxury serif with sharp architectural contrast.
  - Scale: Hero H1 `clamp(2.5rem, 5vw, 4.75rem)`, line-height `1.04`, tracking `-0.025em`.
  - Section H2 `clamp(1.875rem, 3.2vw, 3rem)`, line-height `1.12`, tracking `-0.02em`.
- **Body, Navigation & UI:** `Hanken Grotesk` (`next/font/google`, weights `300, 400, 500, 600, 700`) — clean geometric-humanist sans-serif for crisp readability and tabular UI clarity.
  - Body text: `1rem`–`1.0625rem` (`16px`–`17px`), line-height `1.6`, measure capped at `65ch`.
  - Micro-labels / UI metadata: `0.75rem`–`0.8125rem`, uppercase tracking `+0.12em`–`+0.16em` only where functionally helpful.

## 4. Spatial Rhythm, Surfaces & Elevation

- **Layout Grid:** 12-column responsive CSS grid inside `max-w-[1360px]` container with generous horizontal gutters (`20px` mobile, `32px` tablet, `48px` desktop).
- **Section Pacing:** Alternating `#FAF8F5` (warm alabaster), `#FFFFFF` (gallery white), `#F4F5F7` (soft architectural grey), and `#012549` (deep navy editorial bands) to create clear rhythm without repetitive identical card grids.
- **Radii:** Architectural restraint — `2px`–`4px` subtle corners on photo frames and editorial panels; pill (`9999px`) or crisp `4px` architectural buttons consistently applied (`4px` architectural rectangular buttons with subtle `2px` hover arrow glide match KVN's architectural identity best).
- **Browser Surface Polish:** Custom `::selection` (`#012549` with `#FFFFFF` text), consistent `2px` `#C68401` / `#012549` `:focus-visible` outlines, smooth `tabular-nums` on phone numbers & hours.
