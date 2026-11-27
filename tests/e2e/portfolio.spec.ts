import { expect, test } from "@playwright/test";

const chapters = [
  { slug: "f1insightai", code: "VS.01", title: "F1InsightAI" },
  { slug: "vigil", code: "VS.02", title: "Vigil" },
  { slug: "table-review", code: "VS.03", title: "Table Review" },
  { slug: "pid-intelligence", code: "VS.04", title: "P&ID Intelligence" },
  { slug: "ctr-predictor", code: "VS.05", title: "CTR Predictor" },
] as const;

for (const width of [390, 768, 1440]) {
  test(`homepage renders cleanly at ${width}px with zero overflow, zero console errors, and zero backdrop-blur`, async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    // Zero horizontal overflow
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);

    // Zero backdrop-blur anywhere in rendered CSS
    const blurredNodes = await page.evaluate(() => {
      const hits: string[] = [];
      for (const el of Array.from(document.querySelectorAll("*"))) {
        const style = window.getComputedStyle(el);
        const bf = style.backdropFilter || "";
        const wbf =
          (style as CSSStyleDeclaration & { webkitBackdropFilter?: string })
            .webkitBackdropFilter || "";
        if (
          (bf && bf !== "none" && bf.includes("blur")) ||
          (wbf && wbf !== "none" && wbf.includes("blur"))
        ) {
          hits.push(`${el.tagName}.${el.className}`);
        }
      }
      return hits;
    });
    expect(blurredNodes).toEqual([]);

    // Hero cover spread + portrait
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible();
    await expect(h1).toContainText(/Venkateswara/i);
    await expect(h1).toContainText(/Sahu/i);

    const portrait = page.getByAltText(
      /Editorial halftone portrait of Venkateswara Sahu — inspect with optical loupe/i,
    );
    await expect(portrait).toBeVisible();
    expect(
      await portrait.evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0);

    // Contents TOC + all 5 chapter links
    await expect(
      page.getByRole("heading", { level: 2, name: /Five Fights/i }),
    ).toBeVisible();
    for (const ch of chapters) {
      await expect(
        page.locator(`a[href="/work/${ch.slug}"]`).first(),
      ).toBeVisible();
    }

    // On desktop, Red Thread SVG renders a continuous path linking plates
    if (width >= 1024) {
      const redThreadPath = await page
        .locator('svg path[stroke="#c8201a"]')
        .first()
        .getAttribute("d");
      expect(redThreadPath).toBeTruthy();
      expect((redThreadPath ?? "").length).toBeGreaterThan(80);
    }

    // Closing colophon
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /Bring me something that doesn't add up\. Σ!/i,
      }),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
}

test("all five /work/[slug] tear-downs, exploded wipe controls, and interactive proofs work", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.setViewportSize({ width: 1440, height: 900 });

  // VS.01 — F1InsightAI
  await page.goto("/work/f1insightai");
  await expect(
    page.getByRole("heading", { level: 1, name: "F1InsightAI" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Exploded", exact: true }).click();
  await expect(page.getByText("Exploded View")).toBeVisible();
  await page.getByRole("button", { name: /Enriched FAISS RAG/i }).click();
  await expect(page.getByText(/NODE 02 · ENRICHED FAISS RAG/i)).toBeVisible();
  await expect(page.getByText(/701,694 rows/i).first()).toBeVisible();

  // VS.02 — Vigil
  await page.goto("/work/vigil");
  await expect(
    page.getByRole("heading", { level: 1, name: "Vigil" }),
  ).toBeVisible();
  await expect(page.getByText("65.0% → 95.0%").first()).toBeVisible();
  await page.getByRole("button", { name: /Westfall–Young Calibrated/i }).click();
  await expect(page.getByText(/17 \/ 500/).first()).toBeVisible();
  await page.getByRole("button", { name: /Raw Pearson/i }).click();
  await expect(page.getByText(/492 \/ 500/).first()).toBeVisible();

  // VS.03 — Table Review
  await page.goto("/work/table-review");
  await expect(
    page.getByRole("heading", { level: 1, name: "Table Review" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Exploded", exact: true }).click();
  await expect(page.getByText("Exploded View")).toBeVisible();
  await page.getByRole("button", { name: /Inject OCR Slip/i }).click();
  await expect(page.getByText(/Σ! −\$10,000/).first()).toBeVisible();
  const nightBtn = page.getByRole("button", { name: /Night Paper PDF/i });
  await nightBtn.click();
  await expect(nightBtn).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Reset \(Σ OK\)/i }).click();
  await expect(
    page.getByText(/All horizontal & vertical cross-foots reconcile/i),
  ).toBeVisible();

  // VS.04 — P&ID Intelligence
  await page.goto("/work/pid-intelligence");
  await expect(
    page.getByRole("heading", { level: 1, name: "P&ID Intelligence" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /R001/i }).click();
  await expect(page.getByText(/R001 · TAG COMPLETENESS/i)).toBeVisible();

  // VS.05 — CTR Predictor
  await page.goto("/work/ctr-predictor");
  await expect(
    page.getByRole("heading", { level: 1, name: "CTR Predictor" }),
  ).toBeVisible();
  await expect(page.getByText(/v1 pipeline — pre-split leakage/i)).toBeVisible();
  await page.getByRole("button", { name: /Train · 599,971/i }).click();
  await expect(page.getByText(/TRAIN \[0, 600,000\)/i)).toBeVisible();

  expect(errors).toEqual([]);
});

test("all five /work/[slug] routes have zero horizontal overflow on 390px mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const ch of chapters) {
    await page.goto(`/work/${ch.slug}`);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
  }
});

test("unknown chapter slug returns 404 with Σ! Chapter not found.", async ({
  page,
}) => {
  const response = await page.goto("/work/nonexistent");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: /Σ! Chapter not found\./i }),
  ).toBeVisible();
});

test("OpenGraph images and canonical resume PDF return HTTP 200 with valid content-types", async ({
  page,
  request,
}) => {
  const ogHome = await request.get("/opengraph-image");
  expect(ogHome.status()).toBe(200);
  expect(ogHome.headers()["content-type"]).toContain("image/png");

  const ogVigil = await request.get("/work/vigil/opengraph-image");
  expect(ogVigil.status()).toBe(200);
  expect(ogVigil.headers()["content-type"]).toContain("image/png");

  await page.goto("/");
  const resumeLinks = await page
    .locator('a[href*="/resumes/"]')
    .evaluateAll((nodes) => [
      ...new Set(nodes.map((node) => node.getAttribute("href"))),
    ]);

  expect(resumeLinks).toEqual([
    "/resumes/Venkateswara_Sahu_Applied_AI_Resume.pdf",
  ]);
  const res = await request.get(resumeLinks[0] as string);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
});

test("header and TOC anchors land intended headings cleanly in the top third of the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const headerBottom = await page.locator("header").evaluate((el) => el.getBoundingClientRect().bottom);

  // Chapters -> #contents ("Five Fights")
  await page.locator("header").getByRole("link", { name: "Chapters" }).click();
  await page.waitForTimeout(250);
  const contentsTop = await page.locator("#contents-heading").evaluate((el) => el.getBoundingClientRect().top);
  expect(contentsTop).toBeGreaterThanOrEqual(headerBottom - 2);
  expect(contentsTop).toBeLessThanOrEqual(300);

  // Author -> #author (Author's Note Afterword)
  await page.locator("header").getByRole("link", { name: "Author" }).click();
  await page.waitForTimeout(250);
  const authorTop = await page.locator("#author-heading").evaluate((el) => el.getBoundingClientRect().top);
  expect(authorTop).toBeGreaterThanOrEqual(headerBottom - 2);
  expect(authorTop).toBeLessThanOrEqual(300);

  // TOC Spread ↓ -> VS.05 CTR Predictor title right below header (no gutter gap)
  await page.locator("#contents").scrollIntoViewIfNeeded();
  await page.locator('#contents a[href="#chapter-ctr-predictor"]').nth(1).click();
  await page.waitForTimeout(250);
  const ctrTop = await page.locator("#chapter-heading-ctr-predictor").evaluate((el) => el.getBoundingClientRect().top);
  expect(ctrTop).toBeGreaterThanOrEqual(headerBottom - 2);
  expect(ctrTop).toBeLessThanOrEqual(300);
});
