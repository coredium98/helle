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

    writerDriver.save(snap);
    writerDriver.flush();

    const rawStored = window.localStorage.getItem(HELLE_STORAGE_KEY);
    expect(rawStored).not.toBeNull();

    const readerDriver = createBrowserOrNativeDriver(HELLE_STORAGE_KEY);
    const loaded = readerDriver.load();
    expect(loaded?.settings.calibrationCompleted).toBe(true);
    expect(loaded?.settings.showVowelLength).toBe(true);
    expect(loaded?.cards["lex_v_ankommen_01"]?.stability).toBe(14);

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
