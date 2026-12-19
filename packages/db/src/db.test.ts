// @vitest-environment jsdom
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import {
  createBrowserOrNativeDriver,
  createDefaultSnapshot,
  createSqliteProxyDatabase,
  exportCorpusAndProgressToAnkiTsv,
  exportCorpusAndProgressToCsv,
  fsrsCardsTable,
  HELLE_STORAGE_KEY,
  learnerSettingsTable,
  parseValidatedSnapshot,
  switchSnapshotTargetLanguage,
} from "./index";

describe("@helle/db real on-disk SQLite3 execution, real browser localStorage persistence, and exporters", () => {
  it("executes real Drizzle INSERT, SELECT, and WHERE queries against an on-disk SQLite3 file", async () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "helle-real-sqlite-"));
    const dbPath = path.join(tempDir, "helle-test.sqlite3");
    const sqlite = new DatabaseSync(dbPath);

    try {
      sqlite.exec(`
        CREATE TABLE fsrs_cards (
          lexeme_id TEXT PRIMARY KEY NOT NULL,
          due_iso TEXT NOT NULL,
          stability REAL NOT NULL,
          difficulty REAL NOT NULL,
          elapsed_days INTEGER NOT NULL,
          scheduled_days INTEGER NOT NULL,
          reps INTEGER NOT NULL,
          lapses INTEGER NOT NULL,
          state INTEGER NOT NULL,
          last_review_iso TEXT,
          average_latency_ms INTEGER NOT NULL
        );
        CREATE TABLE learner_settings (
          singleton_id INTEGER PRIMARY KEY NOT NULL,
          payload_json TEXT NOT NULL,
          updated_at_iso TEXT NOT NULL
        );
      `);

      const db = createSqliteProxyDatabase(async (sql, params, method) => {
        const stmt = sqlite.prepare(sql);
        const sqlParams = params as SQLInputValue[];
        if (method === "run") {
          stmt.run(...sqlParams);
          return { rows: [] };
        }
        const rawRows = stmt.all(...sqlParams) as Array<Record<string, unknown>>;
        const valueArrays = rawRows.map((row) => Object.values(row));
        if (method === "get") {
          return { rows: valueArrays[0] ?? [] };
        }
        return { rows: valueArrays };
      });

      await db.insert(fsrsCardsTable).values({
        lexemeId: "lex_v_ankommen_01",
        dueIso: "2026-12-25T00:00:00.000Z",
        stability: 14.5,
        difficulty: 4.1,
        elapsedDays: 14,
        scheduledDays: 14,
        reps: 3,
        lapses: 0,
        state: 2,
        lastReviewIso: "2026-12-18T12:00:00.000Z",
        averageLatencyMs: 1850,
      });

      await db.insert(learnerSettingsTable).values({
        singletonId: 1,
        payloadJson: JSON.stringify({ uiLocale: "fr", zeroTranslationMode: true }),
        updatedAtIso: "2026-12-18T12:00:00.000Z",
      });

      const cards = await db
        .select()
        .from(fsrsCardsTable)
        .where(eq(fsrsCardsTable.lexemeId, "lex_v_ankommen_01"));

      expect(fs.existsSync(dbPath)).toBe(true);
      expect(cards).toHaveLength(1);
      expect(cards[0]?.stability).toBe(14.5);
      expect(cards[0]?.reps).toBe(3);

      const settingsRows = await db.select().from(learnerSettingsTable);
      expect(settingsRows).toHaveLength(1);
      expect(settingsRows[0]?.payloadJson).toContain('"zeroTranslationMode":true');
    } finally {
      sqlite.close();
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("persists, flushes, validates, and reloads learner settings and FSRS state via real localStorage", () => {
    window.localStorage.clear();
    const writerDriver = createBrowserOrNativeDriver(HELLE_STORAGE_KEY);
    expect(writerDriver.load()).toBeNull();

    const snap = createDefaultSnapshot();
    snap.settings.calibrationCompleted = true;
    snap.settings.showVowelLength = true;
    snap.settings.activeStrand = "STRAND_MORPHOLOGY";
    snap.settings.activeMorphView = "VIEW_CROSS_MATRIX";
    snap.settings.activeRootId = "root_v_schliessen";
    snap.settings.activeUnitId = "unit_02_cafe_gender_negation";
    snap.settings.activeUnitStep = "step3";
    snap.settings.unitExerciseProgress = { uex_02_a: [2, 0] };
    snap.cards["lex_v_ankommen_01"] = {
      lexemeId: "lex_v_ankommen_01",
      dueIso: "2026-12-25T00:00:00.000Z",
      stability: 14,
      difficulty: 4.1,
      elapsedDays: 14,
      scheduledDays: 14,
      reps: 3,
      lapses: 0,
      state: 2,
      averageLatencyMs: 1900,
    };

    // Simulate immediate quit (< 140ms debounce window) flushed via __helleFlushPersistence
    writerDriver.save(snap);
    const globalFlush = (window as unknown as { __helleFlushPersistence?: () => string | null })
      .__helleFlushPersistence;
    expect(typeof globalFlush).toBe("function");
    const flushedPayload = globalFlush?.() ?? null;
    expect(flushedPayload).not.toBeNull();

    const rawStored = window.localStorage.getItem(HELLE_STORAGE_KEY);
    expect(rawStored).toBe(flushedPayload);

    const readerDriver = createBrowserOrNativeDriver(HELLE_STORAGE_KEY);
    const loaded = readerDriver.load();
    expect(loaded?.settings.calibrationCompleted).toBe(true);
    expect(loaded?.settings.showVowelLength).toBe(true);
    expect(loaded?.settings.activeStrand).toBe("STRAND_MORPHOLOGY");
    expect(loaded?.settings.activeMorphView).toBe("VIEW_CROSS_MATRIX");
    expect(loaded?.settings.activeRootId).toBe("root_v_schliessen");
    expect(loaded?.settings.activeUnitId).toBe("unit_02_cafe_gender_negation");
    expect(loaded?.settings.activeUnitStep).toBe("step3");
    expect(loaded?.settings.unitExerciseProgress["uex_02_a"]).toEqual([2, 0]);
    expect(loaded?.cards["lex_v_ankommen_01"]?.stability).toBe(14);

    // Backward-compatible migration of legacy v1.1-v1.3 snapshots lacking new resume fields
    const legacyLoaded = parseValidatedSnapshot(
      '{"schemaVersion":1,"settings":{"uiLocale":"en","activeUnitId":"unit_03_time_numbers"}}',
    );
    expect(legacyLoaded?.settings.uiLocale).toBe("en");
    expect(legacyLoaded?.settings.activeStrand).toBe("STRAND_COURSE");
    expect(legacyLoaded?.settings.activeUnitStep).toBe("step1");
    expect(legacyLoaded?.settings.unitExerciseProgress).toEqual({});
    expect(legacyLoaded?.schemaVersion).toBe(2);
    expect(legacyLoaded?.languageProfiles.de.activeUnitId).toBe("unit_03_time_numbers");

    // Isolate per-language FSRS and unit progress when switching between German and Tunisian Arabic
    if (!loaded) {
      throw new Error("Expected loaded snapshot to be defined");
    }
    const switchedToArabic = switchSnapshotTargetLanguage(loaded, "ar");
    expect(switchedToArabic.settings.activeTargetLanguage).toBe("ar");
    expect(switchedToArabic.cards["lex_v_ankommen_01"]).toBeUndefined();
    expect(switchedToArabic.languageProfiles.de.cards["lex_v_ankommen_01"]?.stability).toBe(14);

    switchedToArabic.cards["lex_ar_tn_nefhem_01"] = {
      lexemeId: "lex_ar_tn_nefhem_01",
      dueIso: "2026-12-26T00:00:00.000Z",
      stability: 9,
      difficulty: 4.5,
      elapsedDays: 9,
      scheduledDays: 9,
      reps: 2,
      lapses: 0,
      state: 2,
      averageLatencyMs: 2100,
    };
    const switchedBackToGerman = switchSnapshotTargetLanguage(switchedToArabic, "de");
    expect(switchedBackToGerman.settings.activeTargetLanguage).toBe("de");
    expect(switchedBackToGerman.cards["lex_v_ankommen_01"]?.stability).toBe(14);
    expect(switchedBackToGerman.cards["lex_ar_tn_nefhem_01"]).toBeUndefined();
    expect(switchedBackToGerman.languageProfiles.ar.cards["lex_ar_tn_nefhem_01"]?.stability).toBe(
      9,
    );

    expect(parseValidatedSnapshot('{"schemaVersion":999}')).toBeNull();
    window.localStorage.clear();
  });

  it("exports full corpus and FSRS stability to valid CSV and Anki TSV", () => {
    const snap = createDefaultSnapshot();
    const csv = exportCorpusAndProgressToCsv(snap);
    const lines = csv.split("\n");
    expect(lines[0]).toContain("LexemeId,Type,German");
    expect(lines.length).toBeGreaterThan(165);
    expect(csv).toContain("lex_v_ankommen_01");
    expect(csv).toContain("das Adjektiv");

    const anki = exportCorpusAndProgressToAnkiTsv(snap, "fr");
    expect(anki).toContain("#separator:tab");
    expect(anki).toContain("helle::verb::a1");
  });
});
