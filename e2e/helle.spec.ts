import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const EXPECTED_VERSION = (
  JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf8")) as {
    version: string;
  }
).version;

test.describe("Helle Native German Concepts, Zero-Translation Guided Course, 20 Reference Tables, and Visual Verb Tree", () => {
  test("boots in Zero-Translation Guided Path, validates 7 complete concept chapters & Chunk-to-Slot builder, Visual Reference Tree, fr-CA/en-US switch, and update alerts", async ({
    page,
  }) => {
    await page.route(
      "https://api.github.com/repos/coredium98/helle/releases/latest",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            tag_name: "v9.0.0",
            html_url: "https://github.com/coredium98/helle/releases/tag/v9.0.0",
            draft: false,
            prerelease: false,
          }),
        });
      },
    );

    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");

    // Verify in-app update alert banner appears when a newer GitHub Release exists, and dismisses cleanly
    const updateBanner = page.getByTestId("update-alert-banner");
    await expect(updateBanner).toBeVisible();
    await expect(updateBanner).toContainText(`Nouvelle version disponible : Helle v9.0.0`);
    await page.getByTestId("update-banner-dismiss").click();
    await expect(updateBanner).toHaveCount(0);

    // 1. Verify 3-column macOS Split View geometry & new sidebar hierarchy (Learn German vs Visual Reference)
    const sidebar = page.locator("aside.helle-sidebar");
    await expect(sidebar).toContainText("Apprendre l'allemand");
    await expect(sidebar).toContainText("Aide-mémoire visuel");

    const sidebarBox = await sidebar.boundingBox();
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

    // 2. Verify Home Screen is Guided Course (Unit 1) with inline sidebar sublist, zero duplicate roadmap wall, Chunk-to-Slot Builder & Inspector
    await expect(sidebar.getByTestId("sidebar-sublist-course")).toBeVisible();
    await expect(sidebar.getByTestId("sidebar-sublist-grammar")).toHaveCount(0);
    await expect(sidebar.getByTestId("sidebar-sublist-morphology")).toHaveCount(0);
    await expect(sidebar.getByTestId("sidebar-sublist-cornelsen")).toHaveCount(0);
    await expect(page.getByTestId("collapsed-course-roadmap")).toHaveCount(0);

    await expect(page.getByTestId("guided-course-workspace")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /U1 · Lire l'allemand, saluer et se présenter/i }),
    ).toBeVisible();
    await expect(page.getByTestId("chunk-to-slot-builder")).toBeVisible();
    const inspector = page.locator("aside.helle-inspector");
    await expect(inspector).toContainText("Brique essentielle");
    await expect(inspector).toContainText("Pont contrastif : Français québécois (fr-CA)");

    // Step through Unit 1 in Zero-Translation mode: translations stay hidden until "Indice de sens" is clicked
    await page.getByRole("button", { name: "2. Briques & Sons" }).click();
    await expect(page.getByText(/être \(le verbe #1 de l'allemand\)/i)).toBeVisible();

    await page.getByRole("button", { name: "3. Immersion Berlin" }).click();
    await page.getByRole("button", { name: /Rue berlinoise/i }).click();
    await expect(page.getByText(/T'es-tu nouveau dans le bloc/i)).toHaveCount(0);
    await page.getByRole("button", { name: "Indice de sens" }).first().click();
    await expect(page.getByText(/T'es-tu nouveau dans le bloc/i)).toBeVisible();

    await page.getByRole("button", { name: "4. Pratique Zéro-Traduction" }).click();
    await expect(
      page.getByText(/Nachbar Jonas fragt: Hallo! Woher kommst du und wo wohnst du jetzt\?/i),
    ).toBeVisible();
    await expect(page.getByText("Je suis du Canada et j'habite maintenant à Berlin.")).toHaveCount(
      0,
    );
    await page.getByTestId("peek-meaning-uex_01_a").click();
    await expect(
      page.getByText("Je suis du Canada et j'habite maintenant à Berlin."),
    ).toBeVisible();

    await page
      .getByRole("button", { name: /Marquer l'Unité 1 complétée et passer à l'Unité 2/i })
      .click();
    await expect(
      page.getByRole("heading", { name: /U2 · Commander au café, relais du genre et dire non/i }),
    ).toBeVisible();
    await expect(page.locator("header.helle-toolbar")).toContainText(
      /Unité 2 \/ 12 · 1 complétées/i,
    );

    // 3. Navigate to Concepts & Grammar (contextual inline chapter list + contextual Inspector guide)
    await sidebar.getByRole("button", { name: "Concepts et Grammaire" }).click();
    await expect(sidebar.getByTestId("sidebar-sublist-grammar")).toBeVisible();
    await expect(sidebar.getByTestId("sidebar-sublist-course")).toHaveCount(0);
    await expect(page.getByTestId("collapsed-grammar-picker")).toHaveCount(0);
    await expect(page.getByTestId("grammar-theory-workspace")).toBeVisible();
    await expect(page.getByTestId("chunk-to-slot-builder")).toBeVisible();
    await expect(page.getByTestId("grammar-reference-tables")).toBeVisible();
    await expect(inspector.getByTestId("inspector-context-guide")).toContainText(
      "Repère du Chapitre 1",
    );

    await sidebar
      .getByTestId("sidebar-sublist-grammar")
      .getByRole("button", { name: /3\. Concept 2 : Le Plan fixe à 5 Champs/i })
      .click();
    await expect(page.getByText(/Topologisches Feldermodell/i)).toBeVisible();
    await expect(inspector.getByTestId("inspector-context-guide")).toContainText(
      "Repère du Chapitre 3",
    );
    await page.getByRole("button", { name: /A\. fahre ich mit dem Zug/i }).click();
    await expect(page.getByText(/Col\. 1 = Morgen -> Col\. 2 fixe = fahre/i)).toBeVisible();

    // 4. Navigate to Visual Reference -> Arbre et Verbes -> strictly Arbre | Matrice in toolbar & True 1-to-1 Tree SVG alignment
    await sidebar.getByRole("button", { name: "Arbre et Verbes" }).click();
    await expect(sidebar.getByTestId("sidebar-sublist-morphology")).toBeVisible();
    await expect(sidebar.getByTestId("sidebar-sublist-grammar")).toHaveCount(0);

    const toolbar = page.locator("header.helle-toolbar");
    await expect(toolbar.getByRole("button", { name: "Cas", exact: true })).toHaveCount(0);
    await expect(toolbar.getByRole("button", { name: "Noms", exact: true })).toHaveCount(0);

    const leadBar = await page.locator(".helle-toolbar-leading").boundingBox();
    const trailBar = await page.locator(".helle-toolbar-trailing").boundingBox();
    const matrixTabBox = await toolbar
      .getByRole("button", { name: "Matrice", exact: true })
      .boundingBox();
    if (!leadBar || !trailBar || !matrixTabBox) {
      throw new Error("Expected toolbar leading, center Matrice tab, and trailing capsules");
    }
    expect(Math.abs(leadBar.y - trailBar.y)).toBeLessThan(6);
    expect(matrixTabBox.x + matrixTabBox.width).toBeLessThanOrEqual(trailBar.x - 8);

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

    // Verify dedicated Visual Reference screens: Noms et Komposita, Cas et Prépositions, and Compagnon Cornelsen
    await sidebar.getByRole("button", { name: "Noms et Komposita" }).click();
    await expect(sidebar.getByTestId("sidebar-sublist-morphology")).toHaveCount(0);
    await expect(
      page.getByRole("heading", {
        name: /Architecture des Noms, Genres par Suffixe et Komposita/i,
      }),
    ).toBeVisible();
    await toolbar.getByRole("button", { name: "A1", exact: true }).click();
    await expect(toolbar).toContainText(/\(A1\)/);

    await sidebar.getByRole("button", { name: "Cas et Prépositions" }).click();
    await expect(toolbar.getByRole("group", { name: /Filtre de niveau CECR/i })).toHaveCount(0);
    await expect(inspector.getByTestId("inspector-context-guide")).toContainText(
      "Boussole rapide des Cas & Connecteurs",
    );

    await sidebar.getByRole("button", { name: "Compagnon Cornelsen" }).click();
    await expect(sidebar.getByTestId("sidebar-sublist-cornelsen")).toBeVisible();
    await expect(page.getByTestId("cornelsen-companion-workspace")).toBeVisible();
    await toolbar.getByRole("button", { name: "Vol. B2-C1" }).click();
    await expect(toolbar).toContainText(/B2-C1 \(3 chapitres\)/);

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

    // Switch L1 profile in dedicated Settings section (Right Inspector auto-collapses!) from fr-CA to en-US
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: /Réglages/i })
      .click();
    await expect(page.locator("div.helle-window")).toHaveAttribute("data-inspector", "collapsed");
    await expect(page.getByRole("heading", { name: "Réglages Helle" })).toBeVisible();
    await expect(page.getByTestId("settings-installed-version")).toContainText(
      `Helle v${EXPECTED_VERSION}`,
    );
    await expect(page.getByTestId("settings-open-releases-btn")).toContainText(
      "Télécharger Helle v9.0.0",
    );
    await page.getByRole("radio", { name: /English \(United States\)/i }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();
    await expect(page.getByTestId("settings-installed-version")).toContainText(
      `Installed version: Helle v${EXPECTED_VERSION}`,
    );
    await expect(page.getByTestId("settings-open-releases-btn")).toContainText(
      "Download Helle v9.0.0",
    );

    // Return to Visual Reference -> Verb Tree & Matrix -> bekommen and verify US English false-friend & Germanic cognate bridge
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: "Verb Tree & Matrix" })
      .click();
    await expect(page.locator("div.helle-window")).toHaveAttribute("data-inspector", "open");
    await page.getByRole("button", { name: "Tree", exact: true }).click();
    await page.locator(".helle-root-pill", { hasText: /kom·men/ }).click();
    await page.getByRole("button", { name: /^bekommen:/i }).click();
    await expect(inspector).toContainText("L1 Bridge: American English (en-US)");
    await expect(inspector).toContainText("Major US English false friend");

    // Verify Active Practice (Nouns A1 filter did NOT mutate Practice's global A1-C1 filter!) & Fluency (zero CEFR filter)
    await page.getByRole("button", { name: "Active Practice" }).click();
    await expect(page.getByText(/5-Band Adaptive Placement Calibration/i)).toBeVisible();
    await page.getByRole("button", { name: /Initialize my FSRS profile/i }).click();
    await expect(toolbar.getByRole("button", { name: "A1-C1", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByText(/Tier 1\/3: Tactile Brick Assembly/i)).toBeVisible();
    await expect(page.getByTestId("practice-peek-meaning")).toBeVisible();

    await page.getByRole("button", { name: "Fluency and Voice" }).click();
    await expect(toolbar.getByRole("group", { name: /CEFR level filter/i })).toHaveCount(0);
    await expect(page.getByText(/100%-known sequences ready/i)).toBeVisible();

    await page.keyboard.press("Control+,");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();
    await page.getByRole("button", { name: /Matte Slate/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "slate-dark");
  });
});
