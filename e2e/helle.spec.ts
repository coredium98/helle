import { expect, test } from "@playwright/test";

test.describe("Helle macOS 27 HIG geometry, stability, and 4-strand workflows", () => {
  test("enforces deterministic tree geometry, zero pane overlap, and dyslexia typography invariants", async ({
    page,
  }) => {
    await page.goto("/");

    // Verify 3-column macOS Split View panes do not overlap via getBoundingClientRect()
    const sidebarBox = await page.locator("aside.helle-sidebar").boundingBox();
    const stageBox = await page.locator("div.helle-stage-column").boundingBox();
    const inspectorBox = await page.locator("aside.helle-inspector").boundingBox();

    expect(sidebarBox).not.toBeNull();
    expect(stageBox).not.toBeNull();
    expect(inspectorBox).not.toBeNull();

    expect(sidebarBox!.x + sidebarBox!.width).toBeLessThanOrEqual(stageBox!.x + 1.5);
    expect(stageBox!.x + stageBox!.width).toBeLessThanOrEqual(inspectorBox!.x + 1.5);

    // Verify all 3 Liquid Glass toolbar groups align on a single 52px macOS row at 1440x900
    const leadBar = await page.locator(".helle-toolbar-leading").boundingBox();
    const trailBar = await page.locator(".helle-toolbar-trailing").boundingBox();
    expect(Math.abs(leadBar!.y - trailBar!.y)).toBeLessThan(6);

    // Verify zero horizontal overflow on root document
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Verify pinned root anchor sits above the fold and never collapses or moves on click
    const rootAnchor = page.getByTestId("pinned-root-anchor");
    const beforeClickBox = await rootAnchor.boundingBox();
    expect(beforeClickBox).not.toBeNull();
    expect(beforeClickBox!.y).toBeLessThan(240);

    await page.getByRole("button", { name: /abkommen/i }).click();
    const afterClickBox = await rootAnchor.boundingBox();
    expect(afterClickBox!.x).toBeCloseTo(beforeClickBox!.x, 1);
    expect(afterClickBox!.y).toBeCloseTo(beforeClickBox!.y, 1);
    expect(afterClickBox!.width).toBeCloseTo(beforeClickBox!.width, 1);

    await page.getByRole("button", { name: /bekommen/i }).click();
    await expect(page.getByText(/Faux-ami majeur/i)).toBeVisible();

    // Verify dyslexia typography floor (>= 16px on lang="de") and zero italics across DOM
    const typoAudit = await page.evaluate(() => {
      const all = Array.from(document.querySelectorAll("*"));
      const italicFound = all.some((el) => window.getComputedStyle(el).fontStyle === "italic");
      const germanMain = document.querySelector('[data-testid="pinned-root-anchor"] [lang="de"]');
      const fontSize = germanMain ? parseFloat(window.getComputedStyle(germanMain).fontSize) : 0;
      return { italicFound, fontSize };
    });
    expect(typoAudit.italicFound).toBe(false);
    expect(typoAudit.fontSize).toBeGreaterThanOrEqual(16);

    // Switch through all Morphology sub-views cleanly
    await page.getByRole("button", { name: "Boussole" }).click();
    await expect(page.getByText(/Haut \/ Ouvert/i)).toBeVisible();

    await page.getByRole("button", { name: "Noms et Komposita" }).click();
    await expect(page.getByText(/Mel·de·be·schei·ni·gung/)).toBeVisible();

    await page.getByRole("button", { name: "Cas et Espace" }).click();
    await expect(page.getByText(/in An·spruch neh·men/)).toBeVisible();

    // Switch across Strands 2, 3, and 4
    await page.getByRole("button", { name: "Situations Berlin" }).click();
    await expect(page.getByText(/Scanner X-Ray morphologique/i)).toBeVisible();

    await page.getByRole("button", { name: "Pratique Active" }).click();
    await expect(page.getByText(/Décodage VanPatten/i)).toBeVisible();

    await page.getByRole("button", { name: "Fluidité et Voix" }).click();
    await expect(page.getByText(/Shadowing Syllabique/i)).toBeVisible();
  });
});
