import { describe, expect, it } from "vitest";
import { ANSWER_OUTCOME_CODES, BRACKET_KIND_CODES, PRODUCTION_TIER_CODES } from "@helle/i18n";
import { DERIVED_VERB_BY_ID, FOUNDATION_BY_ID } from "@helle/corpus";
import {
  analyzeGermanSentence,
  buildFluencyShadowingPool,
  buildGraduatedProductionPrompt,
  buildInterleavedSessionQueue,
  computeBerlinCoverage,
  createInitialFsrsRecord,
  determineProductionTier,
  evaluateSpokenShadowing,
  evaluateWrittenGerman,
  recordConfusionEvent,
  reviewFsrsRecord,
  seedCalibrationPriors,
} from "./index";

describe("@helle/learning-engine cognitive, FSRS v5, and dyslexia invariants", () => {
  it("imputes 5-band SUBTLEX calibration priors and prioritizes due FSRS cards across 100% of items", () => {
    const a1Passed = [
      "lex_v_ankommen_01",
      "lex_v_aufstehen_01",
      "lex_v_bekommen_01",
      "lex_v_einkaufen_01",
      "lex_v_aufmachen_01",
    ];
    const seeded = seedCalibrationPriors(a1Passed);
    expect(seeded.length).toBeGreaterThan(a1Passed.length);

    const card = createInitialFsrsRecord("lex_v_nachdenken_01");
    const reviewed = reviewFsrsRecord(card, 3, 2100, 10);
    expect(reviewed.reps).toBe(1);
    expect(reviewed.stability).toBeGreaterThan(0);

    const queue = buildInterleavedSessionQueue({
      cards: Object.fromEntries(seeded.map((c) => [c.lexemeId, c])),
      confusions: [],
      maxTurns: 24,
    });
    expect(queue.turns.length).toBe(24);
    expect(queue.freshCount).toBeGreaterThan(20);

    // A brand-new learner's session queue begins with #1 A1 survival foundations (ich/du, sein)
    const zeroQueue = buildInterleavedSessionQueue({
      cards: {},
      confusions: [],
      maxTurns: 10,
    });
    const firstTurn = zeroQueue.turns[0];
    expect(firstTurn?.kind).toBe("PRODUCTION");
    if (firstTurn?.kind === "PRODUCTION") {
      expect(firstTurn.lexeme.id).toBe("fnd_pron_ich_du");
    }
    const seinLex = FOUNDATION_BY_ID.get("fnd_verb_sein");
    expect(seinLex).toBeDefined();
    if (seinLex) {
      const fndPrompt = buildGraduatedProductionPrompt(seinLex, undefined, "fr");
      expect(fndPrompt.shuffledBricks.length).toBeGreaterThanOrEqual(4);
      expect(fndPrompt.morphHint).toContain("âge");
    }
  });

  it("progresses through the 3-step graduated output ladder based on FSRS stability", () => {
    const verb = DERIVED_VERB_BY_ID.get("lex_v_ankommen_01");
    expect(verb).toBeDefined();
    if (!verb) return;

    expect(determineProductionTier(undefined)).toBe(PRODUCTION_TIER_CODES.BRICK_ASSEMBLY);
    const tier1 = buildGraduatedProductionPrompt(verb, undefined, "fr");
    expect(tier1.shuffledBricks.length).toBeGreaterThan(4);

    const midCard = {
      ...createInitialFsrsRecord(verb.id),
      reps: 2,
      stability: 6,
    };
    expect(determineProductionTier(midCard)).toBe(PRODUCTION_TIER_CODES.MORPHEME_CLOZE);
    const tier2 = buildGraduatedProductionPrompt(verb, midCard, "fr");
    expect(tier2.expectedTargetText.toLowerCase()).toBe("kommt");

    const matureCard = { ...midCard, stability: 21 };
    expect(determineProductionTier(matureCard)).toBe(PRODUCTION_TIER_CODES.FULL_OUTPUT);
  });

  it("distinguishes dyslexic letter transpositions from Class I Ablaut tense errors, unsplit brackets, and case errors", () => {
    // Non-Ablaut dyslexic transposition preserves FSRS grammar credit
    const transposed = evaluateWrittenGerman("Der Zug kmomt an", "Der Zug kommt an");
    expect(transposed.outcome).toBe(ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION);
    expect(transposed.preserveGrammarCredit).toBe(true);
    expect(transposed.divergentTokenIndex).toBe(2);

    // Class I Ablaut (schriebe vs schreibe) is caught as a tense/mood mixup, never forgiven as a typo
    const ablaut = evaluateWrittenGerman("ich schriebe auf", "ich schreibe auf");
    expect(ablaut.outcome).toBe(ANSWER_OUTCOME_CODES.ABLAUT_TENSE_MIXUP);
    expect(ablaut.preserveGrammarCredit).toBe(false);

    // Exact divergentTokenIndex on diacritic approximation
    const diacritic = evaluateWrittenGerman("du faehrst ab", "du fährst ab");
    expect(diacritic.outcome).toBe(ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION);
    expect(diacritic.divergentTokenIndex).toBe(1);

    // Unsplit separable verb in V2 main clause
    const unsplit = evaluateWrittenGerman(
      "Der Zug ankommt um 8 Uhr",
      "Der Zug kommt um 8 Uhr an",
      "an-",
    );
    expect(unsplit.outcome).toBe(ANSWER_OUTCOME_CODES.UNSPLIT_SEPARABLE);

    // Grammatical case pin mismatch (-n vs -m)
    const caseError = evaluateWrittenGerman("auf den Tisch", "auf dem Tisch");
    expect(caseError.outcome).toBe(ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH);
    expect(caseError.preserveGrammarCredit).toBe(false);
  });

  it("resolves dynamic confusion neighbors across all verbs, stress-shift pairs, and nouns", () => {
    let graph = recordConfusionEvent([], "lex_v_ankommen_01");
    expect(graph.length).toBe(1);
    expect(graph[0]?.category).toBe("PREFIX");

    graph = recordConfusionEvent(graph, "lex_v_umfahren_sep_01");
    expect(graph.some((e) => e.category === "STRESS_SHIFT")).toBe(true);
  });

  it("splits Berlin compound nouns, detects typed Satzklammer codes, and builds 100%-known fluency drills", () => {
    const report = analyzeGermanSentence(
      "Ich drucke Ihre Meldebescheinigung im Bürgeramt sofort aus.",
    );
    const compound = report.tokens.find((t) => t.cleanWord === "Meldebescheinigung");
    expect(compound?.segmentedDisplay).toContain("·");
    expect(compound?.predictedGender).toBe("DIE");
    expect(report.bracketSpan?.kindCode).toBe(BRACKET_KIND_CODES.SEPARABLE_V2);
    expect(report.bracketSpan?.endToken).toBe("aus");
    const v2VerbToken = report.tokens.find((t) => t.cleanWord === "drucke");
    const closingParticleToken = report.tokens.find((t) => t.cleanWord === "aus");
    expect(v2VerbToken?.matchedLexemeId).toBe("lex_v_ausdrucken_01");
    expect(closingParticleToken?.matchedLexemeId).toBe("lex_v_ausdrucken_01");

    const a1OnlyQueue = buildInterleavedSessionQueue({
      cards: {},
      confusions: recordConfusionEvent([], "lex_v_umfahren_sep_01"),
      activeCefr: "A1",
      maxTurns: 12,
    });
    const leakedB2Contrast = a1OnlyQueue.turns.some(
      (t) => t.kind === "CONTRASTIVE_PAIR" && t.target.cefr !== "A1",
    );
    expect(leakedB2Contrast).toBe(false);

    const seeded = seedCalibrationPriors(["lex_v_ankommen_01", "lex_v_abfahren_01"]);
    const cov = computeBerlinCoverage(seeded);
    expect(cov.estimatedUnlockedFamilies).toBeGreaterThan(180);

    const pool = buildFluencyShadowingPool(Object.fromEntries(seeded.map((c) => [c.lexemeId, c])));
    expect(pool.drills.length).toBeGreaterThan(0);
    expect(pool.drills[0]?.flattenedSyllables.length).toBeGreaterThan(4);

    const stt = evaluateSpokenShadowing(
      "Ich komme morgen am Ostkreuz an",
      ["Ich", "kom·me", "mor·gen", "am", "Ost·kreuz", "an."],
      2800,
    );
    expect(stt.accuracyPercent).toBe(100);
    expect(stt.syllablesPerSecond).toBeGreaterThan(2);
  });
});
