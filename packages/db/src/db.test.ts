import { describe, expect, it } from "vitest";
import { createDefaultSnapshot, createMemoryDriver, exportCorpusAndProgressToCsv } from "./index";

describe("@helle/db persistence proxy and CSV exporter", () => {
  it("persists and reloads learner settings and FSRS state cleanly", () => {
    const driver = createMemoryDriver();
    expect(driver.load()).toBeNull();

    const snap = createDefaultSnapshot();
    snap.settings.calibrationCompleted = true;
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
    expect(loaded?.cards["lex_v_ankommen_01"]?.stability).toBe(14);
  });

  it("exports full corpus and FSRS stability to valid CSV", () => {
    const snap = createDefaultSnapshot();
    const csv = exportCorpusAndProgressToCsv(snap);
    const lines = csv.split("\n");
    expect(lines[0]).toContain("LexemeId,Type,German");
    expect(lines.length).toBeGreaterThan(130);
    expect(csv).toContain("lex_v_ankommen_01");
    expect(csv).toContain("das Adjektiv");
  });
});
