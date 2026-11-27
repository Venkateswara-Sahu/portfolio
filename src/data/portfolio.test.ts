import { describe, expect, it } from "vitest";

import { getNextProject, getProjectBySlug, PORTFOLIO, SITE_LINKS } from "./portfolio";

describe("editorial portfolio data model", () => {
  it("contains all five verified flagship systems in exhibition order", () => {
    expect(PORTFOLIO.projects.map((p) => p.slug)).toEqual([
      "table-review",
      "vigil",
      "f1insightai",
      "pid-intelligence",
      "ctr-predictor",
    ]);
  });

  it("uses the single canonical public resume PDF and clean links", () => {
    expect(SITE_LINKS.resume).toBe(
      "/resumes/Venkateswara_Sahu_Applied_AI_Resume.pdf",
    );
    expect(SITE_LINKS.email).toBe("venkateswarsahu000@gmail.com");
    for (const project of PORTFOLIO.projects) {
      expect(project.plate).toMatch(/^\/plates\/.+\.jpg$/);
      expect(project.metrics.length).toBeGreaterThanOrEqual(3);
      expect(project.links.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("omits retired or unverified historical claims", () => {
    const serialized = JSON.stringify(PORTFOLIO);
    expect(serialized).not.toContain("0.9067");
    expect(serialized).not.toContain("Unitech");
    expect(serialized).not.toContain("1,00,000");
  });

  it("resolves individual case studies and cycles cleanly to the next work", () => {
    expect(getProjectBySlug("vigil")?.title).toBe("Vigil");
    expect(getNextProject("ctr-predictor").slug).toBe("table-review");
  });
});
