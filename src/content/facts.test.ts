import { describe, expect, it } from "vitest";

import {
  AUTHORS_NOTE,
  CHAPTERS,
  CHRONOLOGY,
  DISCIPLINES,
  getChapterBySlug,
  getNextChapter,
  PROOF_RAIL,
  SITE_LINKS,
  SITE_META,
} from "./chapters";
import { FACT_IDS, FACTS, getFact } from "./facts";
import { MEDIA_DIMS, PLATE_ASSETS } from "./plateCoords";

const RETIRED_STRINGS = [
  "0.9067",
  "Unitech",
  "1,00,000",
  "Kaggriculture",
  "fwer: 5.0",
  "$-10,000",
  "ctrpredictorandscorer.streamlit.app",
];

describe("v4 canonical facts registry and monograph data", () => {
  it("contains 26 complete FactEntry records with full provenance", () => {
    expect(FACT_IDS.length).toBe(26);
    for (const id of FACT_IDS) {
      const entry = getFact(id);
      expect(entry.id).toBe(id);
      expect(entry.value.trim().length).toBeGreaterThan(0);
      expect(entry.label.trim().length).toBeGreaterThan(0);
      expect(entry.n.trim().length).toBeGreaterThan(0);
      expect(entry.test.trim().length).toBeGreaterThan(0);
      expect(entry.source).toMatch(/^https?:\/\//);
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.limit.trim().length).toBeGreaterThan(0);
    }
  });

  it("orders all five chapters in canonical V/S monograph order", () => {
    expect(CHAPTERS.map((c) => c.slug)).toEqual([
      "f1insightai",
      "vigil",
      "table-review",
      "pid-intelligence",
      "ctr-predictor",
    ]);
    expect(CHAPTERS.map((c) => c.code)).toEqual([
      "VS.01",
      "VS.02",
      "VS.03",
      "VS.04",
      "VS.05",
    ]);
  });

  it("binds every chapter and proof rail item to verified FactIds", () => {
    for (const item of PROOF_RAIL) {
      expect(FACTS[item.factId]).toBeDefined();
      expect(item.href).toMatch(/^\/work\//);
    }

    for (const chapter of CHAPTERS) {
      expect(FACTS[chapter.headlineFactId]).toBeDefined();
      expect(chapter.metricFactIds).toHaveLength(3);
      for (const metricId of chapter.metricFactIds) {
        expect(FACTS[metricId]).toBeDefined();
      }
      expect(chapter.specPlate.stack.length).toBeGreaterThanOrEqual(4);
      expect(chapter.links.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("enforces canonical links, resume path, and omits retired claims", () => {
    expect(SITE_LINKS.resume).toBe(
      "/resumes/Venkateswara_Sahu_Applied_AI_Resume.pdf",
    );
    expect(SITE_LINKS.email).toBe("venkateswarsahu000@gmail.com");
    expect(SITE_META.mark).toBe("V/S");

    const ctr = getChapterBySlug("ctr-predictor");
    expect(ctr?.links.some((l) => l.href.includes("evidence/benchmark.json"))).toBe(
      true,
    );

    const serialized = JSON.stringify({
      FACTS,
      CHAPTERS,
      PROOF_RAIL,
      DISCIPLINES,
      CHRONOLOGY,
      AUTHORS_NOTE,
      SITE_META,
      SITE_LINKS,
    });

    for (const retired of RETIRED_STRINGS) {
      expect(serialized).not.toContain(retired);
    }
  });

  it("resolves chapter lookups and cycles cleanly from VS.05 back to VS.01", () => {
    expect(getChapterBySlug("vigil")?.code).toBe("VS.02");
    expect(getChapterBySlug("nonexistent")).toBeUndefined();
    expect(getNextChapter("f1insightai").slug).toBe("vigil");
    expect(getNextChapter("ctr-predictor").slug).toBe("f1insightai");
  });

  it("provides assembled, exploded, and normalized Red Thread coordinates for every chapter", () => {
    for (const chapter of CHAPTERS) {
      const asset = PLATE_ASSETS[chapter.slug];
      expect(asset).toBeDefined();
      expect(asset.assembled).toBe(chapter.plate);
      expect(asset.exploded).toBe(chapter.explodedPlate);
      expect(asset.width).toBe(1200);
      expect(asset.height).toBe(896);

      for (const pt of [
        asset.redLine.start,
        asset.redLine.end,
        asset.redLinePainted.start,
        asset.redLinePainted.end,
      ]) {
        expect(pt.x).toBeGreaterThanOrEqual(0);
        expect(pt.x).toBeLessThanOrEqual(1);
        expect(pt.y).toBeGreaterThanOrEqual(0);
        expect(pt.y).toBeLessThanOrEqual(1);
      }
      expect(asset.redLine.start.y).toBeLessThanOrEqual(asset.redLine.end.y);
    }

    expect(MEDIA_DIMS.portraitCutout.src).toBe("/portrait-cutout.png");
    expect(MEDIA_DIMS.portraitScreentone.src).toBe("/portrait-screentone.png");
  });
});
