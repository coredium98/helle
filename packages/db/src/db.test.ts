import { describe, expect, it } from "vitest";
import {
  createDefaultSnapshot,
  createMemoryDriver,
  createSqliteProxyDatabase,
  exportCorpusAndProgressToAnkiTsv,
  exportCorpusAndProgressToCsv,
  fsrsCardsTable,
  parseValidatedSnapshot,
} from "./index";

describe("@helle/db Drizzle sqlite-proxy schema, Zod validation, and exporters", () => {
  it("executes typed Drizzle sqlite-proxy queries without native or WASM coupling", async () => {
    const executedSql: string[] = [];
    const db = createSqliteProxyDatabase(async (sql) => {
      executedSql.push(sql);
      return { rows: [] };
    });

    const rows = await db.select().from(fsrsCardsTable);
    expect(rows).toEqual([]);
    expect(executedSql[0]).toContain("fsrs_cards");
  });

  it("persists, validates, and reloads learner settings and FSRS state cleanly", () => {
    const driver = createMemoryDriver();
    expect(driver.load()).toBeNull();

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
    driver.save(snap);

    const loaded = driver.load();
    expect(loaded?.settings.calibrationCompleted).toBe(true);
    expect(loaded?.settings.showVowelLength).toBe(true);
    expect(loaded?.cards["lex_v_ankommen_01"]?.stability).toBe(14);

    expect(parseValidatedSnapshot('{"schemaVersion":999}')).toBeNull();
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
