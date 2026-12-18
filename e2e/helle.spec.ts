import { expect, test } from "@playwright/test";

test.describe("Helle macOS 27 HIG geometry, dyslexia invariants, and 4-strand SLA workflows", () => {
  test("enforces 3-column macOS Split View geometry, SVG stem spine, du schließt accuracy, and zero emojis/italics", async ({
    page,
  }) => {
    await page.goto("/");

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

    // Verify SVG magnetic stem spine is visible
    await expect(page.locator("svg.helle-stem-spine-svg")).toBeVisible();

    // Verify pinned root anchor sits above the fold and never collapses or shifts on rail click
    const rootAnchor = page.getByTestId("pinned-root-anchor");
    const beforeClickBox = await rootAnchor.boundingBox();
    if (!beforeClickBox) {
      throw new Error("Expected pinned-root-anchor bounding box");
    }
    expect(beforeClickBox.y).toBeLessThan(250);

    await page.getByRole("button", { name: /^abkommen:/i }).click();
    const afterClickBox = await rootAnchor.boundingBox();
    if (!afterClickBox) {
      throw new Error("Expected pinned-root-anchor bounding box after click");
    }
    expect(afterClickBox.x).toBeCloseTo(beforeClickBox.x, 1);
    expect(afterClickBox.y).toBeCloseTo(beforeClickBox.y, 1);
    expect(afterClickBox.width).toBeCloseTo(beforeClickBox.width, 1);

    await page.getByRole("button", { name: /^bekommen:/i }).click();
    await expect(page.locator("aside.helle-inspector").getByText(/Faux-ami/i)).toBeVisible();

    // Verify dyslexia typography floor (>= 16px on lang="de"), zero italics, and zero speaker emojis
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

    // Verify Cmd+K Spotlight keyboard navigation and du schließt conjugation accuracy
    await page.keyboard.press("Control+k");
    const spotlightInput = page.locator(".helle-spotlight-input");
    await expect(spotlightInput).toBeVisible();
    await spotlightInput.fill("abschließen");
    await page.keyboard.press("Enter");
    await expect(page.locator("aside.helle-inspector")).toContainText("schließt");
    await expect(page.locator("aside.helle-inspector")).not.toContainText("weißt");

    // Verify Morphology sub-views (Compass, Nouns/Komposita, Spatial Cases)
    await page.getByRole("button", { name: "Boussole" }).click();
    await expect(page.getByText(/Vers le haut et émergence/i)).toBeVisible();

    await page.getByRole("button", { name: "Noms", exact: true }).click();
    await expect(page.getByText(/Mel·de·be·schei·ni·gung/)).toBeVisible();
    await expect(page.getByText(/Atelier interactif d'assemblage de Komposita/i)).toBeVisible();

    await page.getByRole("button", { name: "Cas", exact: true }).click();
    await expect(page.getByText(/in An·spruch neh·men/)).toBeVisible();

    // Verify Strand 2 (Berlin Situations + X-Ray + i+1 Scene Generator)
    await page.getByRole("button", { name: "Situations Berlin" }).click();
    await expect(page.getByText(/Scanner X-Ray morphologique/i)).toBeVisible();
    await page.getByRole("button", { name: /Générer un dialogue ciblé/i }).click();
    await expect(page.getByText(/Micro-scène berlinoise i\+1/i)).toBeVisible();

    // Verify Strand 3 (5-band Calibration -> Tier 1 Tactile Brick Assembly)
    await page.getByRole("button", { name: "Pratique Active" }).click();
    await expect(page.getByText(/Calibration adaptative en 5 bandes/i)).toBeVisible();
    await page.getByRole("button", { name: /Initialiser mon profil FSRS/i }).click();
    await expect(page.getByText(/Palier 1\/3 : Assemblage tactile de briques/i)).toBeVisible();

    // Verify Strand 4 (100%-known Syllable Karaoke Shadowing)
    await page.getByRole("button", { name: "Fluidité et Voix" }).click();
    await expect(page.getByText(/séquences 100 % connues prêtes/i)).toBeVisible();

    // Verify Cmd+, System Settings and Slate Dark theme switch
    await page.keyboard.press("Control+,");
    await expect(page.getByRole("dialog", { name: "Réglages Helle" })).toBeVisible();
    await page.getByRole("button", { name: /Ardoise mate/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "slate-dark");
  });
});
