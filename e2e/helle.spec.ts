import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const EXPECTED_VERSION = (
  JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf8")) as {
    version: string;
  }
).version;

test.describe("Helle Native German Concepts, Zero-Translation Guided Course, 20 Reference Tables, and Visual Verb Tree", () => {
  test("boots in Zero-Translation Guided Path, validates all 10 contextualized screens, real unintercepted GitHub update check, and real localStorage reload persistence", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");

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
    expect(Math.abs(toolbarBox.height - 56)).toBeLessThanOrEqual(2);
    expect(Math.abs(inspectorTopbarBox.height - 56)).toBeLessThanOrEqual(2);
    expect(
      Math.abs(
        toolbarBox.y + toolbarBox.height - (inspectorTopbarBox.y + inspectorTopbarBox.height),
      ),
    ).toBeLessThanOrEqual(1);

    // 2. Verify Home Screen is Guided Course (20-unit A1.1-B1 spiral) with 4 progressive stages in sidebar & 4-stage active lesson engine
    const courseSublist = sidebar.getByTestId("sidebar-sublist-course");
    await expect(courseSublist).toBeVisible();
    await expect(courseSublist).toContainText("A1.1 · Premiers pas (U1-U6)");
    await expect(courseSublist).toContainText("A1.2 · Quotidien & Passé (U7-U12)");
    await expect(courseSublist).toContainText("A2 · Espace & Connecteurs (U13-U16)");
    await expect(courseSublist).toContainText("B1 · Nuances & Vie à Berlin (U17-U20)");
    await expect(sidebar.getByTestId("sidebar-sublist-grammar")).toHaveCount(0);
    await expect(sidebar.getByTestId("sidebar-sublist-morphology")).toHaveCount(0);
    await expect(sidebar.getByTestId("sidebar-sublist-cornelsen")).toHaveCount(0);
    await expect(page.getByTestId("collapsed-course-roadmap")).toHaveCount(0);

    await expect(page.getByTestId("guided-course-workspace")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /U1 · Saluer et dire qui on est/i }),
    ).toBeVisible();
    await expect(page.getByTestId("unit-one-rule-card")).toContainText(
      "Grammatik aktiv A1-B1 · Kap. 1, 3, 11",
    );
    const inspector = page.locator("aside.helle-inspector");
    await expect(inspector).toContainText("Brique essentielle");
    await expect(inspector).toContainText("Pont contrastif : Français québécois (fr-CA)");

    // Stage 1: Zero-Translation dialogue hides translations by default + active comprehension check
    const spiralDialogue = page.getByTestId("unit-spiral-dialogue");
    await expect(spiralDialogue).not.toContainText("Salut ! Je suis Jonas. Qui es-tu ?");
    await spiralDialogue.getByRole("button", { name: "Indice de sens" }).first().click();
    await expect(spiralDialogue).toContainText("Salut ! Je suis Jonas. Qui es-tu ?");

    await page.getByTestId("comprehension-opt-ucmp_01_a-0").click();
    await expect(page.getByTestId("comprehension-opt-ucmp_01_a-0")).toHaveAttribute(
      "data-state",
      "correct",
    );

    // Stage 2: Distractor assembly rejects morphological intruder ("bist"), then validates clean sequence and updates FSRS v5
    await page.getByRole("button", { name: "2. Assemblage avec Intrus" }).click();
    const bank1a = page.getByTestId("assembly-bank-uasm_01_a");
    await bank1a.getByRole("button", { name: "ich", exact: true }).click();
    await bank1a.getByRole("button", { name: "bist", exact: true }).click();
    await page.getByTestId("check-assembly-uasm_01_a").click();
    await expect(page.getByTestId("assembly-feedback-uasm_01_a")).toContainText(
      "Intrus sélectionné (bist)",
    );

    await page
      .getByTestId("assembly-card-uasm_01_a")
      .getByRole("button", { name: "Vider" })
      .click();
    for (const tok of ["ich", "bin", "aus", "Kanada", "und", "neu", "in", "Berlin"]) {
      await bank1a.getByRole("button", { name: tok, exact: true }).click();
    }
    await page.getByTestId("check-assembly-uasm_01_a").click();
    await expect(page.getByTestId("assembly-solved-uasm_01_a")).toContainText(
      "Ich bin aus Kanada und neu in Berlin.",
    );

    // Stage 3: Blank-slate memory recall (exact match + dyslexia adjacent letter-transposition tolerance "bsit" -> "bist")
    await page.getByRole("button", { name: "3. Rappel de Mémoire" }).click();
    await page.getByTestId("recall-input-urec_01_a").fill("bist");
    await page.getByTestId("check-recall-urec_01_a").click();
    await expect(page.getByTestId("recall-feedback-urec_01_a")).toContainText("ich -> bin");

    await page.getByTestId("recall-input-urec_01_a").fill("bin");
    await page.getByTestId("check-recall-urec_01_a").click();
    await expect(page.getByTestId("recall-solved-urec_01_a")).toContainText(
      "Ja, ich bin aus Kanada.",
    );

    await page.getByTestId("recall-input-urec_01_b").fill("bsit");
    await page.getByTestId("check-recall-urec_01_b").click();
    await expect(page.getByTestId("recall-solved-urec_01_b")).toContainText("bist");

    // Stage 4: Live FSRS v5 stability anchor verified before unit completion, then advance Unit 1 -> Unit 2 / 20
    await page.getByRole("button", { name: "4. Bilan & Ancrage FSRS" }).click();
    await expect(page.getByTestId("unit-fsrs-anchor-grid")).toContainText(/Stabilité :/);
    await page.getByTestId("complete-unit-cta").click();
    await expect(
      page.getByRole("heading", { name: /U2 · Origine, quartier et langues/i }),
    ).toBeVisible();
    await expect(page.locator("header.helle-toolbar")).toContainText(
      /Unité 2 \/ 20 · 1 complétées/i,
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
    await expect(page.getByTestId("tree-verb-node")).toHaveCount(7);
    await expect(
      page.locator('[data-testid="true-tree-svg"] circle.helle-tree-node-dot'),
    ).toHaveCount(7);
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
    await expect(page.getByTestId("pinned-root-anchor")).toBeVisible();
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

    // Open Settings modal sheet over live workspace, run real GitHub Releases update check, switch L1 profile, and verify effortless exit paths (X icon, Escape, backdrop click)
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: /Réglages/i })
      .click();
    await expect(page.getByTestId("settings-modal-sheet")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Réglages Helle" })).toBeVisible();
    await expect(page.getByTestId("settings-installed-version")).toContainText(
      `Helle v${EXPECTED_VERSION}`,
    );
    await page.getByTestId("settings-check-updates-btn").click();
    await expect(page.getByTestId("settings-update-status")).toContainText(
      /version la plus récente|Mise à jour disponible|Impossible de vérifier/i,
    );
    await page.getByRole("radio", { name: /English \(United States\)/i }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.getByRole("heading", { name: "Helle Settings" })).toBeVisible();
    await expect(page.getByTestId("settings-installed-version")).toContainText(
      `Installed version: Helle v${EXPECTED_VERSION}`,
    );
    await expect(page.getByTestId("settings-open-releases-btn")).toBeVisible();

    // Exit Path 1: Close via top-right X button
    await page.getByTestId("settings-close-icon-btn").click();
    await expect(page.getByTestId("settings-modal-sheet")).toHaveCount(0);

    // Exit Path 2: Reopen via Cmd+, and exit via Escape
    await page.keyboard.press("Control+,");
    await expect(page.getByTestId("settings-modal-sheet")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("settings-modal-sheet")).toHaveCount(0);

    // Top toolbar has zero redundant Settings gear icon; Settings lives in Sidebar footer and Cmd+,
    await expect(toolbar.getByRole("button", { name: /Settings|Réglages/i })).toHaveCount(0);

    // Exit Path 3: Reopen via Sidebar Settings button and exit by clicking outside on backdrop
    await page
      .locator("aside.helle-sidebar")
      .getByRole("button", { name: /Settings/i })
      .click();
    await expect(page.getByTestId("settings-modal-sheet")).toBeVisible();
    await page.mouse.click(24, 24);
    await expect(page.getByTestId("settings-modal-sheet")).toHaveCount(0);

    // Verify mouse-resizable Split-View dividers on both Sidebar and Right Inspector
    const sidebarHandle = page.getByTestId("sidebar-resize-handle");
    const inspectorHandle = page.getByTestId("inspector-resize-handle");
    const sHandleBox = await sidebarHandle.boundingBox();
    const iHandleBox = await inspectorHandle.boundingBox();
    if (!sHandleBox || !iHandleBox) {
      throw new Error("Expected sidebar and inspector split-view resize handles");
    }

    await page.mouse.move(sHandleBox.x + 4, 300);
    await page.mouse.down();
    await page.mouse.move(296, 300);
    await page.mouse.up();
    const resizedSidebar = await sidebar.boundingBox();
    expect(Math.abs((resizedSidebar?.width ?? 0) - 296)).toBeLessThanOrEqual(3);

    const vpWidth = page.viewportSize()?.width ?? 1280;
    await page.mouse.move(iHandleBox.x + 4, 300);
    await page.mouse.down();
    await page.mouse.move(vpWidth - 416, 300);
    await page.mouse.up();
    const resizedInspector = await inspector.boundingBox();
    expect(Math.abs((resizedInspector?.width ?? 0) - 416)).toBeLessThanOrEqual(3);

    // Double-click split handles to reset back to default macOS column widths (244px and 372px)
    await page.getByTestId("sidebar-resize-handle").dblclick();
    await page.getByTestId("inspector-resize-handle").dblclick();
    expect(Math.abs(((await sidebar.boundingBox())?.width ?? 0) - 244)).toBeLessThanOrEqual(2);
    expect(Math.abs(((await inspector.boundingBox())?.width ?? 0) - 372)).toBeLessThanOrEqual(2);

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

    // 1) Reload from Settings: verify Helle restores en-US, Matte Slate, AND resumes the last active learning strand (Fluency and Voice)
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "slate-dark");
    await expect(page.getByText(/100%-known sequences ready/i)).toBeVisible();

    // 2) Return to Guided Path (Unit 2 / 20 · 1 completed), advance mid-unit to Step 2, place 1 brick in the tray, and reload mid-exercise
    await page.locator("aside.helle-sidebar").getByRole("button", { name: "Guided Path" }).click();
    await expect(page.locator("header.helle-toolbar")).toContainText(/Unit 2 \/ 20 · 1 completed/i);
    await page.getByRole("button", { name: "2. Assembly with Distractors" }).click();
    await expect(
      page.getByText(/Active Clause Assembly with Morphological Distractors/i),
    ).toBeVisible();

    const firstTray = page.getByTestId("assembly-tray-uasm_02_a");
    const firstBrickPool = page.getByTestId("assembly-bank-uasm_02_a");
    const firstScrambledBrick = firstBrickPool.locator("button").first();
    const chosenBrickText = (await firstScrambledBrick.textContent()) ?? "";
    await firstScrambledBrick.click();
    await expect(firstTray.locator("button")).toHaveCount(1);

    await page.reload();
    await expect(page.getByTestId("guided-course-workspace")).toBeVisible();
    await expect(
      page.getByText(/Active Clause Assembly with Morphological Distractors/i),
    ).toBeVisible();
    await expect(page.getByTestId("assembly-tray-uasm_02_a").locator("button")).toHaveCount(1);
    await expect(page.getByTestId("assembly-tray-uasm_02_a")).toContainText(chosenBrickText.trim());
  });
});
