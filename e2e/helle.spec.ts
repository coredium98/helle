import { expect, test } from "@playwright/test";

test.describe("Helle Guided A1-A2 Course, SCOBA Grammar Theory, True 1-to-1 Tree, Single-Verb Matrix, and fr-CA/en-US lenses", () => {
  test("boots on Guided Path Unit 1, validates SCOBA Theory, True 1-to-1 Tree geometry, Single-Verb Matrix, and fr-CA/en-US switch", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");

    // 1. Verify 3-column macOS Split View geometry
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

    // 2. Verify Home Screen is Guided Course (Unit 1 A1 Survival) & Inspector matches Unit 1
    await expect(page.getByTestId("guided-course-workspace")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /U1 · Lire l'allemand, saluer et se présenter/i }),
    ).toBeVisible();
    const inspector = page.locator("aside.helle-inspector");
    await expect(inspector).toContainText("Brique essentielle");
    await expect(inspector).toContainText("Pont contrastif : Français québécois (fr-CA)");

    // Step through Unit 1: Core Words -> Berlin Dialogue (Québécois street register) -> Unit Practice -> Complete Unit 1
    await page.getByRole("button", { name: "2. Mots essentiels" }).click();
    await expect(page.getByText(/être \(le verbe #1 de l'allemand\)/i)).toBeVisible();

    await page.getByRole("button", { name: "3. Dialogue Berlin" }).click();
    await page.getByRole("button", { name: /Rue berlinoise/i }).click();
    await expect(page.getByText(/T'es-tu nouveau dans le bloc/i)).toBeVisible();

    await page.getByRole("button", { name: "4. Pratique de l'unité" }).click();
    await page
      .getByRole("button", { name: /Marquer l'Unité 1 complétée et passer à l'Unité 2/i })
      .click();
    await expect(
      page.getByRole("heading", { name: /U2 · Commander au café, les 3 genres et dire non/i }),
    ).toBeVisible();
    await expect(page.getByText(/1 \/ 12 unités complétées/i)).toBeVisible();

    // 3. Navigate to dedicated Grammar & Theory pillar (6 SCOBA modules)
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: "Grammaire et Théorie" })
      .click();
    await expect(page.getByTestId("grammar-theory-workspace")).toBeVisible();
    await page
      .getByRole("button", { name: /3\. Le secret #1 de l'allemand : la tenaille/i })
      .first()
      .click();
    await expect(page.getByText(/Stade Pienemann 4 & CBLI/i)).toBeVisible();
    await page.getByRole("button", { name: /A\. zahlen/i }).click();
    await expect(page.getByText(/Génial : « möchte » fait déjà tout le travail/i)).toBeVisible();

    // 4. Navigate to Root Workshop -> Verify True 1-to-1 Tree SVG alignment & Single-Verb Matrix
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: "Atelier des Racines" })
      .click();

    const leadBar = await page.locator(".helle-toolbar-leading").boundingBox();
    const trailBar = await page.locator(".helle-toolbar-trailing").boundingBox();
    const casTabBox = await page.getByRole("button", { name: "Cas", exact: true }).boundingBox();
    if (!leadBar || !trailBar || !casTabBox) {
      throw new Error("Expected toolbar leading, center Cas tab, and trailing capsules");
    }
    expect(Math.abs(leadBar.y - trailBar.y)).toBeLessThan(6);
    expect(casTabBox.x + casTabBox.width).toBeLessThanOrEqual(trailBar.x - 8);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Mechanically verify 1-to-1 SVG branch count & exact vertical midpoint alignment with every derived verb card
    const treeAlignment = await page.evaluate(() => {
      const nodes = Array.from(document.querySelectorAll('[data-testid="tree-verb-node"]'));
      const paths = Array.from(
        document.querySelectorAll('[data-testid="true-tree-svg"] path.helle-tree-branch'),
      );
      const dots = Array.from(
        document.querySelectorAll('[data-testid="true-tree-svg"] circle.helle-tree-node-dot'),
      );
      const maxDeltaPx = nodes.reduce((acc, node, idx) => {
        const dot = dots[idx];
        if (!dot) return 999;
        const nRect = node.getBoundingClientRect();
        const dRect = dot.getBoundingClientRect();
        const nodeMidY = nRect.top + nRect.height / 2;
        const dotMidY = dRect.top + dRect.height / 2;
        return Math.max(acc, Math.abs(nodeMidY - dotMidY));
      }, 0);
      return {
        nodeCount: nodes.length,
        pathCount: paths.length,
        dotCount: dots.length,
        maxDeltaPx,
      };
    });
    expect(treeAlignment.nodeCount).toBe(7);
    expect(treeAlignment.pathCount).toBe(7);
    expect(treeAlignment.dotCount).toBe(7);
    expect(treeAlignment.maxDeltaPx).toBeLessThanOrEqual(3);

    // In fr-CA (Québécois) mode, bekommen must NOT display an English 'become' false-friend alert
    await page.getByRole("button", { name: /^bekommen:/i }).click();
    await expect(inspector).toContainText("Pont contrastif : Français québécois (fr-CA)");
    await expect(inspector).not.toContainText("Major US English false friend");

    // Verify Single-Verb Matrix (only active verb's 7 derivatives, not 55 verbs!) + optional family compare toggle
    await page.getByRole("button", { name: "Matrice", exact: true }).click();
    const matrixView = page.getByTestId("single-verb-matrix");
    await expect(matrixView).toBeVisible();
    await expect(matrixView.locator("tbody tr")).toHaveCount(7);
    await page.getByTestId("matrix-toggle-family").click();
    await expect(matrixView.locator("thead th")).toHaveCount(4);

    // Dyslexia typography floor (>= 16px on lang="de"), zero italics, and zero speaker emojis
    await page.getByRole("button", { name: "Arbre", exact: true }).click();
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

    // Switch L1 profile in dedicated Settings section from fr-CA to en-US
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: /Réglages/i })
      .click();
    await expect(page.getByRole("heading", { name: "Réglages Helle" })).toBeVisible();
    await page.getByRole("radio", { name: /English \(United States\)/i }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();

    // Return to Root Workshop -> bekommen and verify US English false-friend & Germanic cognate bridge
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: "Root Workshop" })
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
