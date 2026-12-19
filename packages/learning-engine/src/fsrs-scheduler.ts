import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from "ts-fsrs";
import {
  ADJECTIVE_ENTRIES,
  ALL_DERIVED_VERBS,
  CALIBRATION_BANDS,
  DERIVED_VERB_BY_ID,
  FOUNDATION_LEXEMES,
  getLexemeCefrById,
  NOUN_ENTRIES,
  VANPATTEN_ITEMS,
  type CefrLevel,
  type DerivedVerb,
  type FoundationLexeme,
  type NounEntry,
  type VanPattenItem,
} from "@helle/corpus";
import { PRODUCTION_TIER_CODES, type ProductionTierCode, type UiLocale } from "@helle/i18n";
import type { ConfusionEdge } from "./confusion-graph";

const FSRS_TARGET_RETENTION = 0.9;
const FSRS_MAXIMUM_INTERVAL_DAYS = 365;
const MS_PER_DAY = 86_400_000;
const FSRS_DECAY_FACTOR = 19 / 81;
const FSRS_DECAY_EXPONENT = -0.5;

const LATENCY_BASE_ALLOWANCE_MS = 3500;
const LATENCY_PER_CHAR_MS = 120;
const LATENCY_EMA_PREV_WEIGHT = 0.7;
const LATENCY_EMA_NEW_WEIGHT = 0.3;

const TIER_2_STABILITY_THRESHOLD_DAYS = 2;
const TIER_3_STABILITY_THRESHOLD_DAYS = 14;
const SLOW_FLUENCY_STABILITY_FLOOR_DAYS = 5;

const DEFAULT_CALIBRATION_DIFFICULTY = 4.2;
const DEFAULT_CALIBRATION_REPS = 3;
const DEFAULT_CALIBRATION_STATE = 2;
const DEFAULT_CALIBRATION_LATENCY_MS = 2200;
const BAND_PASS_RATIO = 0.65;
const IMPUTED_BAND_STABILITY_FACTOR = 0.6;

const STABILITY_BY_CEFR: Record<CefrLevel, number> = {
  A1: 28,
  A2: 18,
  B1: 11,
  B2: 7,
  C1: 5,
};

const scheduler = fsrs({
  request_retention: FSRS_TARGET_RETENTION,
  maximum_interval: FSRS_MAXIMUM_INTERVAL_DAYS,
});

export interface FsrsCardRecord {
  lexemeId: string;
  dueIso: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  learningSteps?: number;
  reps: number;
  lapses: number;
  state: number;
  lastReviewIso?: string;
  averageLatencyMs: number;
}

function normalizeFsrsState(value: number): State {
  if (value === State.Learning || value === State.Review || value === State.Relearning) {
    return value;
  }
  return State.New;
}

function toTsFsrsCard(rec: FsrsCardRecord): Card {
  const base: Omit<Card, "last_review"> = {
    due: new Date(rec.dueIso),
    stability: rec.stability,
    difficulty: rec.difficulty,
    scheduled_days: rec.scheduledDays,
    learning_steps: rec.learningSteps ?? 0,
    reps: rec.reps,
    lapses: rec.lapses,
    state: normalizeFsrsState(rec.state),
  };
  return rec.lastReviewIso ? { ...base, last_review: new Date(rec.lastReviewIso) } : base;
}

export function createInitialFsrsRecord(lexemeId: string, now = new Date()): FsrsCardRecord {
  const empty = createEmptyCard(now);
  return {
    lexemeId,
    dueIso: empty.due.toISOString(),
    stability: empty.stability,
    difficulty: empty.difficulty,
    elapsedDays: 0,
    scheduledDays: empty.scheduled_days,
    learningSteps: empty.learning_steps,
    reps: empty.reps,
    lapses: empty.lapses,
    state: empty.state,
    averageLatencyMs: 0,
  };
}

export function estimateRetrievabilityPercent(
  record: FsrsCardRecord | undefined,
  now = new Date(),
): number {
  if (!record || record.stability <= 0) return 0;
  const refMs = record.lastReviewIso ? new Date(record.lastReviewIso).getTime() : now.getTime();
  const elapsedDays = Math.max(0, (now.getTime() - refMs) / MS_PER_DAY);
  const retrievability = Math.pow(
    1 + FSRS_DECAY_FACTOR * (elapsedDays / record.stability),
    FSRS_DECAY_EXPONENT,
  );
  return Math.max(1, Math.min(100, Math.round(retrievability * 100)));
}

export function computeExpectedLatencyBudgetMs(targetCharCount: number): number {
  return LATENCY_BASE_ALLOWANCE_MS + Math.max(4, targetCharCount) * LATENCY_PER_CHAR_MS;
}

export function isCardAccurateButSlow(
  record: FsrsCardRecord | undefined,
  targetCharCount = 12,
): boolean {
  if (!record || record.stability < SLOW_FLUENCY_STABILITY_FLOOR_DAYS) return false;
  return record.averageLatencyMs > computeExpectedLatencyBudgetMs(targetCharCount);
}

export function reviewFsrsRecord(
  record: FsrsCardRecord,
  grade: 1 | 2 | 3 | 4,
  latencyMs: number,
  targetCharCount = 12,
  now = new Date(),
): FsrsCardRecord {
  const ratingMap: Record<1 | 2 | 3 | 4, Grade> = {
    1: Rating.Again,
    2: Rating.Hard,
    3: Rating.Good,
    4: Rating.Easy,
  };

  // Speed-dyslexia normalized latency weighting: effortful slow recall downgrades Easy -> Good
  const latencyBudgetMs = computeExpectedLatencyBudgetMs(targetCharCount);
  let effectiveGrade = grade;
  if (grade === 4 && latencyMs > latencyBudgetMs) {
    effectiveGrade = 3;
  }

  const next = scheduler.next(toTsFsrsCard(record), now, ratingMap[effectiveGrade]);
  const c = next.card;
  const prevAvg = record.averageLatencyMs > 0 ? record.averageLatencyMs : latencyMs;
  const elapsedDays = record.lastReviewIso
    ? Math.max(
        0,
        Math.round((now.getTime() - new Date(record.lastReviewIso).getTime()) / MS_PER_DAY),
      )
    : 0;

  return {
    lexemeId: record.lexemeId,
    dueIso: c.due.toISOString(),
    stability: Number(c.stability.toFixed(4)),
    difficulty: Number(c.difficulty.toFixed(4)),
    elapsedDays,
    scheduledDays: c.scheduled_days,
    learningSteps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    lastReviewIso: now.toISOString(),
    averageLatencyMs: Math.round(
      prevAvg * LATENCY_EMA_PREV_WEIGHT + latencyMs * LATENCY_EMA_NEW_WEIGHT,
    ),
  };
}

export function seedCalibrationPriors(
  knownLexemeIds: string[],
  cefrLookup: (id: string) => CefrLevel = getLexemeCefrById,
  now = new Date(),
): FsrsCardRecord[] {
  const checkedSet = new Set(knownLexemeIds);
  const imputedIds = new Set<string>(knownLexemeIds);

  // Adaptive 5-band SUBTLEX-DE imputation: passing >= 65% of a band seeds priors across that band
  for (const band of CALIBRATION_BANDS) {
    const passedCount = band.sampleLexemeIds.filter((id) => checkedSet.has(id)).length;
    if (
      band.sampleLexemeIds.length > 0 &&
      passedCount / band.sampleLexemeIds.length >= BAND_PASS_RATIO
    ) {
      for (const verb of ALL_DERIVED_VERBS) {
        if (verb.cefr === band.cefr && verb.frequencyRank <= band.imputedMaxFrequencyRank) {
          imputedIds.add(verb.id);
        }
      }
      for (const noun of NOUN_ENTRIES) {
        if (noun.cefr === band.cefr && noun.frequencyRank <= band.imputedMaxFrequencyRank) {
          imputedIds.add(noun.id);
        }
      }
      for (const adj of ADJECTIVE_ENTRIES) {
        if (adj.cefr === band.cefr && adj.frequencyRank <= band.imputedMaxFrequencyRank) {
          imputedIds.add(adj.id);
        }
      }
      for (const fnd of FOUNDATION_LEXEMES) {
        if (fnd.cefr === band.cefr && fnd.frequencyRank <= band.imputedMaxFrequencyRank) {
          imputedIds.add(fnd.id);
        }
      }
    }
  }

  return [...imputedIds].map((id) => {
    const level = cefrLookup(id);
    const baseStab = STABILITY_BY_CEFR[level];
    const stab = checkedSet.has(id)
      ? baseStab
      : Math.max(4, Math.round(baseStab * IMPUTED_BAND_STABILITY_FACTOR));
    const future = new Date(now.getTime() + stab * MS_PER_DAY);
    return {
      lexemeId: id,
      dueIso: future.toISOString(),
      stability: stab,
      difficulty: DEFAULT_CALIBRATION_DIFFICULTY,
      elapsedDays: stab,
      scheduledDays: stab,
      reps: DEFAULT_CALIBRATION_REPS,
      lapses: 0,
      state: DEFAULT_CALIBRATION_STATE,
      lastReviewIso: now.toISOString(),
      averageLatencyMs: DEFAULT_CALIBRATION_LATENCY_MS,
    };
  });
}

export function determineProductionTier(card: FsrsCardRecord | undefined): ProductionTierCode {
  if (!card || card.reps <= 1 || card.stability < TIER_2_STABILITY_THRESHOLD_DAYS) {
    return PRODUCTION_TIER_CODES.BRICK_ASSEMBLY;
  }
  if (card.stability < TIER_3_STABILITY_THRESHOLD_DAYS) {
    return PRODUCTION_TIER_CODES.MORPHEME_CLOZE;
  }
  return PRODUCTION_TIER_CODES.FULL_OUTPUT;
}

export interface GraduatedProductionSpec {
  tier: ProductionTierCode;
  lexemeId: string;
  cefr: CefrLevel;
  directGermanStimulus: string;
  visualConceptCues: string[];
  promptMeaning: string;
  morphHint: string;
  morphMeta: string;
  fullGermanSentence: string;
  expectedTargetText: string;
  shuffledBricks: string[];
  clozeBefore: string;
  clozeAfter: string;
  separablePrefixHint?: string;
}

function deterministicShuffle(tokens: string[], seedKey: string): string[] {
  const indexed = tokens.map((tok, i) => {
    let hash = (i + 1) * 31;
    for (let c = 0; c < seedKey.length; c++) {
      hash = (hash * 33 + seedKey.charCodeAt(c) + tok.charCodeAt(c % tok.length)) % 9973;
    }
    return { tok, hash };
  });
  const sorted = [...indexed].sort((a, b) => a.hash - b.hash).map((x) => x.tok);
  // Ensure shuffled order differs from original when >= 2 distinct tokens exist
  if (sorted.join(" ") === tokens.join(" ") && sorted.length >= 2) {
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    if (first !== undefined && last !== undefined) {
      sorted[0] = last;
      sorted[sorted.length - 1] = first;
    }
  }
  return sorted;
}

export type PracticeProductionLexeme = DerivedVerb | NounEntry | FoundationLexeme;

export function buildGraduatedProductionPrompt(
  lexeme: PracticeProductionLexeme,
  card: FsrsCardRecord | undefined,
  locale: UiLocale,
): GraduatedProductionSpec {
  const tier = determineProductionTier(card);

  if ("german" in lexeme) {
    const rawWords = lexeme.exampleDe.split(/\s+/).filter(Boolean);
    const clozeIdx = rawWords.length > 1 ? 1 : 0;
    const clozeWord = (rawWords[clozeIdx] ?? lexeme.german).replace(/[.,!?]/g, "");
    const contextPreview =
      `${rawWords.slice(0, clozeIdx).join(" ")} [ ___ ] ${rawWords.slice(clozeIdx + 1).join(" ")}`.trim();
    return {
      tier,
      lexemeId: lexeme.id,
      cefr: lexeme.cefr,
      directGermanStimulus: `Baustein im Kontext: ${lexeme.german}`,
      visualConceptCues: [`[${lexeme.category}]`, `[Muster : ${contextPreview}]`],
      promptMeaning:
        tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE
          ? `${lexeme.meaning[locale]} : ${lexeme.exampleTranslation[locale]}`
          : lexeme.exampleTranslation[locale],
      morphHint: lexeme.l1Bridge[locale],
      morphMeta: `${lexeme.german} · ${lexeme.cefr}`,
      fullGermanSentence: lexeme.exampleDe,
      expectedTargetText:
        tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE ? clozeWord : lexeme.exampleDe,
      shuffledBricks: deterministicShuffle(rawWords, lexeme.id),
      clozeBefore: rawWords.slice(0, clozeIdx).join(" "),
      clozeAfter: rawWords.slice(clozeIdx + 1).join(" "),
    };
  }

  if ("verb" in lexeme) {
    const clause = lexeme.clauses.hauptsatz;
    const rawWords = clause.germanPlain.split(/\s+/).filter(Boolean);
    const v2Clean = clause.v2Token.toLowerCase();
    const targetIdx = rawWords.findIndex((w) => w.replace(/[.,!?]/g, "").toLowerCase() === v2Clean);
    const clozeIdx = targetIdx >= 0 ? targetIdx : 0;
    const clozeWord = (rawWords[clozeIdx] ?? lexeme.verb).replace(/[.,!?]/g, "");
    const isSep =
      lexeme.separability === "SEPARABLE" ||
      (lexeme.separability === "DUAL_STRESS" && lexeme.stressedSyllableIndex === 0);
    const middleContext = rawWords
      .filter((_, idx) => idx !== clozeIdx && (!isSep || idx !== rawWords.length - 1))
      .join(" ");

    const expectedTargetText =
      tier === PRODUCTION_TIER_CODES.BRICK_ASSEMBLY
        ? clause.germanPlain
        : tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE
          ? clozeWord
          : clause.germanPlain;

    return {
      tier,
      lexemeId: lexeme.id,
      cefr: lexeme.cefr,
      directGermanStimulus: `Verb-Baukasten: ${lexeme.prefix} + ${lexeme.syllables.replace(lexeme.prefix.slice(0, -1), "").replace(/^·/, "")} -> ${lexeme.syllables}`,
      visualConceptCues: [
        isSep ? "[Trennbar : Pos. 2 ... Präfix Ende]" : "[Fest verbunden in Pos. 2]",
        `[Perfekt : ${lexeme.auxiliary} ${lexeme.partizipII}]`,
        `[Satzrahmen : ${middleContext}]`,
      ],
      promptMeaning:
        tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE
          ? `${lexeme.natural[locale]} : ${clause.natural[locale]}`
          : clause.natural[locale],
      morphHint: lexeme.literal[locale],
      morphMeta: `${lexeme.auxiliary} · ${lexeme.valency}`,
      fullGermanSentence: clause.germanPlain,
      expectedTargetText,
      shuffledBricks: deterministicShuffle(rawWords, lexeme.id),
      clozeBefore: rawWords.slice(0, clozeIdx).join(" "),
      clozeAfter: rawWords.slice(clozeIdx + 1).join(" "),
      ...(isSep ? { separablePrefixHint: lexeme.prefix } : {}),
    };
  }

  const rawWords = lexeme.berlinExample.de.split(/\s+/).filter(Boolean);
  const fullPhrase = `${lexeme.article} ${lexeme.noun}`;
  const maskedExample = lexeme.berlinExample.de.replace(
    new RegExp(lexeme.noun, "i"),
    `[ ___ ${lexeme.syllables} ]`,
  );
  return {
    tier,
    lexemeId: lexeme.id,
    cefr: lexeme.cefr,
    directGermanStimulus: `Nomen im Satz: ${maskedExample}`,
    visualConceptCues: [
      `[Bausteine : ${lexeme.bricks.map((b) => b.segment).join(" + ")}]`,
      `[Plural : ${lexeme.plural}]`,
    ],
    promptMeaning:
      tier === PRODUCTION_TIER_CODES.BRICK_ASSEMBLY
        ? lexeme.berlinExample.translation[locale]
        : lexeme.meaning[locale],
    morphHint: lexeme.bricks.map((b) => `${b.segment} (${b.gloss[locale]})`).join(" + "),
    morphMeta: `${lexeme.article} · ${lexeme.plural}`,
    fullGermanSentence: lexeme.berlinExample.de,
    expectedTargetText:
      tier === PRODUCTION_TIER_CODES.BRICK_ASSEMBLY
        ? lexeme.berlinExample.de
        : tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE
          ? lexeme.article
          : fullPhrase,
    shuffledBricks: deterministicShuffle(rawWords, lexeme.id),
    clozeBefore: "",
    clozeAfter: lexeme.noun,
  };
}

export type PracticeQueueTurn =
  | {
      kind: "PRODUCTION";
      lexeme: PracticeProductionLexeme;
      isDue: boolean;
      retrievabilityPercent: number;
    }
  | {
      kind: "VANPATTEN";
      item: VanPattenItem;
    }
  | {
      kind: "CONTRASTIVE_PAIR";
      target: DerivedVerb;
      distractor: DerivedVerb;
      edgeOccurrences: number;
    };

export interface PracticeQueueSummary {
  turns: PracticeQueueTurn[];
  dueCount: number;
  freshCount: number;
  confusionCount: number;
}

export function buildInterleavedSessionQueue(options: {
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
  activeCefr?: CefrLevel | "ALL";
  activeCornelsenTopicId?: string | "ALL";
  maxTurns?: number;
  now?: Date;
}): PracticeQueueSummary {
  const {
    cards,
    confusions,
    activeCefr = "ALL",
    activeCornelsenTopicId = "ALL",
    maxTurns = 36,
    now = new Date(),
  } = options;
  const nowMs = now.getTime();

  const matchingFoundations = FOUNDATION_LEXEMES.filter(
    (f) =>
      (activeCefr === "ALL" || f.cefr === activeCefr) &&
      (activeCornelsenTopicId === "ALL" || f.cornelsenTopicId === activeCornelsenTopicId),
  );
  const matchingVerbs = ALL_DERIVED_VERBS.filter(
    (v) =>
      (activeCefr === "ALL" || v.cefr === activeCefr) &&
      (activeCornelsenTopicId === "ALL" || v.cornelsenTopicId === activeCornelsenTopicId),
  );
  const matchingNouns = NOUN_ENTRIES.filter(
    (n) =>
      (activeCefr === "ALL" || n.cefr === activeCefr) &&
      (activeCornelsenTopicId === "ALL" || activeCornelsenTopicId === "corn_a1b1_genus_komposita"),
  );

  const poolVerbs = matchingVerbs.length > 0 ? matchingVerbs : [...ALL_DERIVED_VERBS];
  const poolNouns = matchingNouns;
  const allCandidates: PracticeProductionLexeme[] = [
    ...matchingFoundations,
    ...poolVerbs,
    ...poolNouns,
  ];

  const dueItems: Array<{
    lexeme: PracticeProductionLexeme;
    retrievability: number;
  }> = [];
  const freshItems: PracticeProductionLexeme[] = [];

  for (const lex of allCandidates) {
    const rec = cards[lex.id];
    if (rec) {
      if (new Date(rec.dueIso).getTime() <= nowMs || rec.lapses > rec.reps) {
        dueItems.push({
          lexeme: lex,
          retrievability: estimateRetrievabilityPercent(rec, now),
        });
      }
    } else {
      freshItems.push(lex);
    }
  }

  dueItems.sort((a, b) => a.retrievability - b.retrievability);
  freshItems.sort((a, b) => a.frequencyRank - b.frequencyRank);

  // If every item is already scheduled in the future, review lowest-retrievability items
  if (dueItems.length === 0 && freshItems.length === 0) {
    for (const lex of allCandidates) {
      dueItems.push({
        lexeme: lex,
        retrievability: estimateRetrievabilityPercent(cards[lex.id], now),
      });
    }
    dueItems.sort((a, b) => a.retrievability - b.retrievability);
  }

  const productionCandidates: Array<{
    lexeme: PracticeProductionLexeme;
    isDue: boolean;
    retrievabilityPercent: number;
  }> = [
    ...dueItems.map((d) => ({
      lexeme: d.lexeme,
      isDue: true,
      retrievabilityPercent: d.retrievability,
    })),
    ...freshItems.map((f) => ({
      lexeme: f,
      isDue: false,
      retrievabilityPercent: 0,
    })),
  ];

  // Anti-blocking spacing: prevent back-to-back items sharing the same verb root
  const spacedProduction: typeof productionCandidates = [];
  const remaining = [...productionCandidates];
  while (remaining.length > 0 && spacedProduction.length < maxTurns) {
    const prev = spacedProduction[spacedProduction.length - 1];
    const prevRootId = prev && "verb" in prev.lexeme ? prev.lexeme.rootId : "";
    const diffIdx = remaining.findIndex(
      (cand) => !("verb" in cand.lexeme) || cand.lexeme.rootId !== prevRootId,
    );
    const pickIdx = diffIdx >= 0 ? diffIdx : 0;
    const picked = remaining.splice(pickIdx, 1)[0];
    if (picked) spacedProduction.push(picked);
  }

  const vpPool = VANPATTEN_ITEMS.filter(
    (vp) =>
      (activeCefr === "ALL" || vp.cefr === activeCefr) &&
      (activeCornelsenTopicId === "ALL" || vp.cornelsenTopicId === activeCornelsenTopicId),
  );
  const effectiveVp = vpPool.length > 0 ? vpPool : VANPATTEN_ITEMS;

  const contrastiveTurns: PracticeQueueTurn[] = [];
  for (const edge of confusions) {
    const leftVerb = DERIVED_VERB_BY_ID.get(edge.leftId);
    const rightVerb = DERIVED_VERB_BY_ID.get(edge.rightId);
    if (
      leftVerb &&
      rightVerb &&
      (activeCefr === "ALL" || leftVerb.cefr === activeCefr || rightVerb.cefr === activeCefr)
    ) {
      contrastiveTurns.push({
        kind: "CONTRASTIVE_PAIR",
        target: leftVerb,
        distractor: rightVerb,
        edgeOccurrences: edge.occurrences,
      });
    }
  }
  if (contrastiveTurns.length === 0) {
    const defLeft = DERIVED_VERB_BY_ID.get("lex_v_umfahren_sep_01");
    const defRight = DERIVED_VERB_BY_ID.get("lex_v_umfahren_insep_01");
    if (
      defLeft &&
      defRight &&
      (activeCefr === "ALL" || defLeft.cefr === activeCefr || defRight.cefr === activeCefr)
    ) {
      contrastiveTurns.push({
        kind: "CONTRASTIVE_PAIR",
        target: defLeft,
        distractor: defRight,
        edgeOccurrences: 1,
      });
    }
  }

  const turns: PracticeQueueTurn[] = [];
  let vpCursor = 0;
  let confCursor = 0;

  spacedProduction.forEach((prod, idx) => {
    turns.push({
      kind: "PRODUCTION",
      lexeme: prod.lexeme,
      isDue: prod.isDue,
      retrievabilityPercent: prod.retrievabilityPercent,
    });

    if (idx % 2 === 0) {
      const vpItem = effectiveVp[vpCursor % effectiveVp.length];
      if (vpItem) {
        turns.push({ kind: "VANPATTEN", item: vpItem });
        vpCursor += 1;
      }
    } else if (idx % 3 === 1 && contrastiveTurns.length > 0) {
      const cTurn = contrastiveTurns[confCursor % contrastiveTurns.length];
      if (cTurn) {
        turns.push(cTurn);
        confCursor += 1;
      }
    }
  });

  return {
    turns: turns.slice(0, maxTurns),
    dueCount: dueItems.length,
    freshCount: freshItems.length,
    confusionCount: confusions.length,
  };
}
