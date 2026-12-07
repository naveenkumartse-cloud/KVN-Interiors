import { afterEach, describe, expect, it } from "vitest";
import { getSiteUrl } from "@/lib/seo";
import { computeMasterGain, studioAudio } from "@/lib/studio-audio";
import {
  FINISH_DIRECTIONS,
  INTERIOR_SCENES,
} from "@/components/interactive/InteriorHotspotExplorer";
import { INTERIOR_ZONES } from "@/components/interactive/Interior3DExperience";
import {
  OPENING_STYLES,
  UPVC_PARTS,
} from "@/components/interactive/UpvcProfileViewer";

describe("getSiteUrl", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalVercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const originalVercelUrl = process.env.VERCEL_URL;

  afterEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    process.env.VERCEL_PROJECT_PRODUCTION_URL = originalVercelProdUrl;
    process.env.VERCEL_URL = originalVercelUrl;
  });

  it("prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://kvninteriors.in/";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "kvn-prod.vercel.app";
    process.env.VERCEL_URL = "kvn-preview.vercel.app";

    expect(getSiteUrl()).toBe("https://kvninteriors.in");
  });

  it("falls back to VERCEL_PROJECT_PRODUCTION_URL with https prefix", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "kvn-prod.vercel.app";
    process.env.VERCEL_URL = "kvn-preview.vercel.app";

    expect(getSiteUrl()).toBe("https://kvn-prod.vercel.app");
  });

  it("falls back to VERCEL_URL when production URL is unset", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    process.env.VERCEL_URL = "kvn-preview.vercel.app";

    expect(getSiteUrl()).toBe("https://kvn-preview.vercel.app");
  });

  it("falls back to localhost:3000 when no valid env URL exists", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "invalid-url-without-scheme";
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    delete process.env.VERCEL_URL;

    expect(getSiteUrl()).toBe("http://localhost:3000");
  });
});

describe("StudioAudioEngine safety & gain", () => {
  it("stays muted by default and computes audible non-zero gain when unmuted", () => {
    const snap = studioAudio.getSnapshot();
    expect(snap.enabled).toBe(false);
    expect(computeMasterGain(0.65, false)).toBe(0);

    const activeGain = computeMasterGain(0.65, true);
    expect(activeGain).toBeGreaterThan(0.1);
    expect(activeGain).toBeLessThanOrEqual(0.25);
  });
});

describe("Interior3DExperience zones", () => {
  it("defines 4 distinct interactive kitchen/interior zones with bounded camera coords", () => {
    expect(INTERIOR_ZONES.length).toBe(4);
    const ids = INTERIOR_ZONES.map((z) => z.id);
    expect(new Set(ids).size).toBe(4);
    for (const zone of INTERIOR_ZONES) {
      expect(zone.camPos.length).toBe(3);
      expect(zone.target.length).toBe(3);
      expect(zone.camPos[1]).toBeGreaterThan(0.5);
      expect(zone.heading.trim().length).toBeGreaterThan(5);
    }
  });
});

describe("INTERIOR_SCENES & FINISH_DIRECTIONS", () => {
  it("defines kitchen, living, and bedroom scenes with bounded hotspot coordinates", () => {
    expect(INTERIOR_SCENES.length).toBe(3);
    const sceneIds = INTERIOR_SCENES.map((scene) => scene.id);
    expect(new Set(sceneIds).size).toBe(3);
    expect(sceneIds).toContain("bedroom");

    for (const scene of INTERIOR_SCENES) {
      expect(scene.hotspots.length).toBeGreaterThanOrEqual(4);
      const hotspotIds = scene.hotspots.map((spot) => spot.id);
      expect(new Set(hotspotIds).size).toBe(hotspotIds.length);

      for (const spot of scene.hotspots) {
        expect(spot.xPercent).toBeGreaterThanOrEqual(0);
        expect(spot.xPercent).toBeLessThanOrEqual(100);
        expect(spot.yPercent).toBeGreaterThanOrEqual(0);
        expect(spot.yPercent).toBeLessThanOrEqual(100);
        expect(spot.title.trim().length).toBeGreaterThan(0);
        expect(spot.detail.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("defines finish direction palettes with swatches and descriptions", () => {
    expect(FINISH_DIRECTIONS.length).toBe(2);
    for (const dir of FINISH_DIRECTIONS) {
      expect(dir.swatches.length).toBeGreaterThanOrEqual(4);
      expect(dir.summary.trim().length).toBeGreaterThan(10);
    }
  });
});

describe("UpvcProfileViewer constants", () => {
  it("defines distinct opening styles and 5 bounded component parts", () => {
    expect(OPENING_STYLES.map((s) => s.id)).toEqual([
      "closed",
      "casement",
      "sliding",
    ]);
    expect(UPVC_PARTS.length).toBe(5);
    const ids = UPVC_PARTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(5);
    for (const part of UPVC_PARTS) {
      expect(Number.isFinite(part.focusRotX)).toBe(true);
      expect(Number.isFinite(part.focusRotY)).toBe(true);
      expect(part.description.trim().length).toBeGreaterThan(15);
    }
  });
});
