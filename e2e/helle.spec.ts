import { expect, test } from "@playwright/test";

test.describe("Helle macOS 27 HIG geometry, L1 fr-CA vs en-US pedagogical lenses, and 4-strand SLA workflows", () => {
  test("enforces 3-column macOS Split View geometry, dedicated Settings section, and distinct fr-CA vs en-US explanations", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");

    const sidebarBox = await page.locator("aside.helle-sidebar").boundingBox();
    const stageBox = await page.locator("div.helle-stage-column").boundingBox();
    const inspectorBox = await page.locator("aside.helle-inspector").boundingBox();
    const inspectorTopbarBox = await page.locator(".helle-inspector-topbar").boundingBox();
    const toolbarBox = await page.locator("header.helle-toolbar").boundingBox();

    if (!sidebarBox || !stageBox || !inspectorBox || !inspectorTopbarBox || !toolbarBox) {
      throw new Error("Expected 3-column macOS Split View layout bounding boxes to be present");
    }

    expect(sidebarBox.x + sidebarBox.width).toBeLessThanOrEqual(stageBox.x + 1.5);
    expect(stageBox.x + stageBox.width).toBeLessThanOrEqual(inspectorBox.x + 1.5);
    expect(Math.abs(toolbarBox.height - 52)).toBeLessThanOrEqual(2);
    expect(Math.abs(inspectorTopbarBox.height - 52)).toBeLessThanOrEqual(2);

    const leadBar = await page.locator(".helle-toolbar-leading").boundingBox();
    const trailBar = await page.locator(".helle-toolbar-trailing").boundingBox();
    const casTabBox = await page.getByRole("button", { name: "Cas", exact: true }).boundingBox();
    if (!leadBar || !trailBar || !casTabBox) {
      throw new Error("Expected toolbar leading, center Cas tab, and trailing capsules");
    }
    expect(Math.abs(leadBar.y - trailBar.y)).toBeLessThan(6);
    expect(casTabBox.x + casTabBox.width).toBeLessThanOrEqual(trailBar.x - 8);
    expect(casTabBox.width).toBeGreaterThanOrEqual(36);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    await expect(page.locator("svg.helle-stem-spine-svg")).toBeVisible();

    const rootAnchor = page.getByTestId("pinned-root-anchor");
    const beforeClickBox = await rootAnchor.boundingBox();
    if (!beforeClickBox) {
      throw new Error("Expected pinned-root-anchor bounding box");
    }
    expect(beforeClickBox.y).toBeLessThan(310);

    await page.getByRole("button", { name: /^abkommen:/i }).click();
    const afterClickBox = await rootAnchor.boundingBox();
    if (!afterClickBox) {
      throw new Error("Expected pinned-root-anchor bounding box after click");
    }
    expect(afterClickBox.x).toBeCloseTo(beforeClickBox.x, 1);
    expect(afterClickBox.y).toBeCloseTo(beforeClickBox.y, 1);
    expect(afterClickBox.width).toBeCloseTo(beforeClickBox.width, 1);

    // In fr-CA (Québécois) mode, bekommen must NOT display an English 'become' false-friend alert
    await page.getByRole("button", { name: /^bekommen:/i }).click();
    const inspector = page.locator("aside.helle-inspector");
    await expect(inspector).toContainText("Pont contrastif : Français québécois (fr-CA)");
    await expect(inspector).toContainText("Prononciation (oreille québécoise)");
    await expect(inspector).not.toContainText("Major US English false friend");

    // Dyslexia typography floor (>= 16px on lang="de"), zero italics, and zero speaker emojis
    const domAudit = await page.evaluate(() => {
      const all = Array.from(document.querySelectorAll("*"));
      const italicFound = all.some((el) => window.getComputedStyle(el).fontStyle === "italic");
      const germanMain = document.querySelector('[data-testid="pinned-root-anchor"] [lang="de"]');
      const fontSize = germanMain ? parseFloat(window.getComputedStyle(germanMain).fontSize) : 0;
      const hasEmojiSpeaker = (document.body.textContent ?? "").includes("🔊");
      return { italicFound, fontSize, hasEmojiSpeaker };
    });
    expect(domAudit.italicFound).toBe(false);
    expect(domAudit.fontSize).toBeGreaterThanOrEqual(16);
    expect(domAudit.hasEmojiSpeaker).toBe(false);

    // Cmd+K Spotlight: check Franco-Québécois trap on anrufen, then du schließt accuracy
    await page.keyboard.press("Control+k");
    const spotlightInput = page.locator(".helle-spotlight-input");
    await expect(spotlightInput).toBeVisible();
    await spotlightInput.fill("anrufen");
    await page.keyboard.press("Enter");
    await expect(inspector).toContainText("Piège francophone : Accusatif direct");

    await page.keyboard.press("Control+k");
    await page.locator(".helle-spotlight-input").fill("abschließen");
    await page.keyboard.press("Enter");
    await expect(inspector).toContainText("schließt");
    await expect(inspector).not.toContainText("weißt");

    // Verify Morphology sub-views & spoken Québécois Berlin street mode
    await page.getByRole("button", { name: "Noms", exact: true }).click();
    await expect(page.getByText(/Contraste franco-québécois/i)).toBeVisible();

    await page.getByRole("button", { name: "Situations Berlin" }).click();
    await page.getByRole("button", { name: /Rue berlinoise/i }).click();
    await expect(page.getByText(/Pas de trouble/i)).toBeVisible();

    // Open dedicated Settings section from Sidebar and switch to American English (en-US)
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: /Réglages/i })
      .click();
    await expect(page.getByRole("heading", { name: "Réglages Helle" })).toBeVisible();
    await page.getByRole("radio", { name: /English \(United States\)/i }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();
    await page.getByRole("button", { name: "Back to workshop" }).click();

    // Return to Word Workshop -> bekommen and verify US English false-friend & Germanic cognate bridge
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: "Word Workshop" })
      .click();
    await page.getByRole("button", { name: "Tree", exact: true }).click();
    await page.locator(".helle-root-pill", { hasText: /kom·men/ }).click();
    await page.getByRole("button", { name: /^bekommen:/i }).click();
    await expect(inspector).toContainText("L1 Bridge: American English (en-US)");
    await expect(inspector).toContainText("Major US English false friend");

    // Verify Active Practice, Fluency, and Slate Dark theme switch in Settings
    await page.getByRole("button", { name: "Active Practice" }).click();
    await expect(page.getByText(/5-Band Adaptive Placement Calibration/i)).toBeVisible();
    await page.getByRole("button", { name: /Initialize my FSRS profile/i }).click();
    await expect(page.getByText(/Tier 1\/3: Tactile Brick Assembly/i)).toBeVisible();

    await page.getByRole("button", { name: "Fluency and Voice" }).click();
    await expect(page.getByText(/100%-known sequences ready/i)).toBeVisible();

    await page.keyboard.press("Control+,");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();
    await page.getByRole("button", { name: /Matte Slate/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "slate-dark");
  });
});
