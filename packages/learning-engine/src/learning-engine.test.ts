import { describe, expect, it } from "vitest";
import {
  analyzeGermanSentence,
  computeBerlinCoverage,
  createInitialFsrsRecord,
  evaluateWrittenGerman,
  recordConfusionEvent,
  reviewFsrsRecord,
  seedCalibrationPriors,
} from "./index";

describe("@helle/learning-engine cognitive and predictive invariants", () => {
  it("schedules FSRS v5 reviews and seeds calibration priors cleanly", () => {
    const seeded = seedCalibrationPriors(["lex_v_ankommen_01", "lex_v_umfahren_sep_01"], (id) =>
      id.includes("umfahren") ? "B2" : "A1",
    );
    expect(seeded[0]!.stability).toBe(28);
    expect(seeded[1]!.stability).toBe(7);

    const card = createInitialFsrsRecord("lex_v_nachdenken_01");
    const reviewed = reviewFsrsRecord(card, 3, 2100);
    expect(reviewed.reps).toBe(1);
    expect(reviewed.stability).toBeGreaterThan(0);
  });

  it("distinguishes dyslexic ie/ei letter transpositions from real case errors", () => {
    const transposed = evaluateWrittenGerman("ich schriebe auf", "ich schreibe auf");
    expect(transposed.outcome).toBe("ANSWER_SPELLING_TRANSPOSITION");
    expect(transposed.preserveGrammarCredit).toBe(true);

    const diacritic = evaluateWrittenGerman("du faehrst ab", "du fährst ab");
    expect(diacritic.outcome).toBe("ANSWER_DIACRITIC_APPROXIMATION");

    const caseError = evaluateWrittenGerman("auf den Tisch", "auf dem Tisch");
    expect(caseError.outcome).toBe("ANSWER_GRAMMAR_MISMATCH");
    expect(caseError.preserveGrammarCredit).toBe(false);
  });

  it("tracks confused pairs and ranks stress-shift / prefix collisions", () => {
    let graph = recordConfusionEvent([], "lex_v_umfahren_sep_01");
    graph = recordConfusionEvent(graph, "lex_v_umfahren_sep_01");
    expect(graph[0]!.occurrences).toBe(2);
    expect(graph[0]!.category).toBe("STRESS_SHIFT");
  });

  it("splits Berlin compound nouns and locates Satzklammer brackets offline", () => {
    const report = analyzeGermanSentence(
      "Ich drucke Ihre Meldebescheinigung im Bürgeramt sofort aus.",
    );
    const compound = report.tokens.find((t) => t.cleanWord === "Meldebescheinigung");
    expect(compound?.segmentedDisplay).toContain("·");
    expect(compound?.predictedGender).toBe("DIE");
    expect(report.bracketSpan?.startIndex).toBe(1);
    expect(report.tokens[report.bracketSpan!.endIndex]!.cleanWord).toBe("aus");
  });

  it("computes marginal Berlin 95% coverage and highest-leverage next root", () => {
    const seeded = seedCalibrationPriors(["lex_v_ankommen_01", "lex_v_abfahren_01"], () => "A1");
    const cov = computeBerlinCoverage(seeded);
    expect(cov.estimatedUnlockedFamilies).toBeGreaterThan(180);
    expect(cov.nextHighestLeverageRoot).not.toBeNull();
  });
});
