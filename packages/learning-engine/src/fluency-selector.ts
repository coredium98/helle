import {
  DERIVED_VERB_BY_ID,
  FLUENCY_STARTER_SEQUENCES,
  NOUN_BY_ID,
  splitWordIntoSyllables,
  type CefrLevel,
  type LocalizedText,
} from "@helle/corpus";
import { SPEECH_RECOGNITION_CODES, type SpeechRecognitionCode } from "@helle/i18n";
import { isCardAccurateButSlow, type FsrsCardRecord } from "./fsrs-scheduler";

const FLUENCY_KNOWN_STABILITY_DAYS = 3;
const PRONUNCIATION_PASS_RATIO = 0.78;

export interface DynamicShadowingDrill {
  id: string;
  cefr: CefrLevel;
  plain: string;
  syllableWords: string[];
  flattenedSyllables: Array<{
    wordIndex: number;
    syllableIndexInWord: number;
    globalIndex: number;
    text: string;
  }>;
  translation: LocalizedText;
  isSpeedPriority: boolean;
}

export interface SpokenShadowingEvaluation {
  statusCode: SpeechRecognitionCode;
  transcript: string;
  accuracyPercent: number;
  syllablesPerSecond: number;
  missedWordIndices: number[];
}

function buildFlattenedSyllables(
  syllableWords: readonly string[],
): DynamicShadowingDrill["flattenedSyllables"] {
  const result: DynamicShadowingDrill["flattenedSyllables"] = [];
  let globalIndex = 0;
  syllableWords.forEach((word, wordIndex) => {
    const segs = splitWordIntoSyllables(word);
    segs.forEach((text, syllableIndexInWord) => {
      result.push({
        wordIndex,
        syllableIndexInWord,
        globalIndex,
        text,
      });
      globalIndex += 1;
    });
  });
  return result;
}

function segmentPlainSentence(
  plain: string,
  targetLexemeSyllables?: string,
  targetSurface?: string,
): string[] {
  return plain
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const stripped = word.replace(/[.,!?]/g, "");
      const punct = word.slice(stripped.length);
      if (
        targetLexemeSyllables &&
        targetSurface &&
        stripped.toLowerCase() === targetSurface.toLowerCase()
      ) {
        return `${targetLexemeSyllables}${punct}`;
      }
      return word;
    });
}

export function buildFluencyShadowingPool(
  cards: Record<string, FsrsCardRecord>,
  activeCefr: CefrLevel | "ALL" = "ALL",
  maxItems = 12,
): { drills: DynamicShadowingDrill[]; slowPriorityCount: number } {
  const knownIds = new Set(
    Object.values(cards)
      .filter((c) => c.stability >= FLUENCY_KNOWN_STABILITY_DAYS)
      .map((c) => c.lexemeId),
  );

  const dynamic: DynamicShadowingDrill[] = [];

  for (const id of knownIds) {
    const rec = cards[id];
    const verb = DERIVED_VERB_BY_ID.get(id);
    if (verb && (activeCefr === "ALL" || verb.cefr === activeCefr)) {
      const clause = verb.clauses.hauptsatz;
      const syllableWords = segmentPlainSentence(clause.germanPlain, verb.syllables, verb.verb);
      const isSpeedPriority = isCardAccurateButSlow(rec, clause.germanPlain.length);
      dynamic.push({
        id: `dyn_v_${verb.id}`,
        cefr: verb.cefr,
        plain: clause.germanPlain,
        syllableWords,
        flattenedSyllables: buildFlattenedSyllables(syllableWords),
        translation: clause.natural,
        isSpeedPriority,
      });
      continue;
    }

    const noun = NOUN_BY_ID.get(id);
    if (noun && (activeCefr === "ALL" || noun.cefr === activeCefr)) {
      const syllableWords = segmentPlainSentence(noun.berlinExample.de, noun.syllables, noun.noun);
      const isSpeedPriority = isCardAccurateButSlow(rec, noun.berlinExample.de.length);
      dynamic.push({
        id: `dyn_n_${noun.id}`,
        cefr: noun.cefr,
        plain: noun.berlinExample.de,
        syllableWords,
        flattenedSyllables: buildFlattenedSyllables(syllableWords),
        translation: noun.berlinExample.translation,
        isSpeedPriority,
      });
    }
  }

  for (const seq of FLUENCY_STARTER_SEQUENCES) {
    if (activeCefr !== "ALL" && seq.cefr !== activeCefr) continue;
    const allKnown =
      knownIds.size === 0
        ? seq.cefr === "A1" || seq.cefr === "A2"
        : seq.requiredLexemeIds.every((reqId) => knownIds.has(reqId));
    if (allKnown) {
      dynamic.push({
        id: seq.id,
        cefr: seq.cefr,
        plain: seq.plain,
        syllableWords: [...seq.syllableWords],
        flattenedSyllables: buildFlattenedSyllables(seq.syllableWords),
        translation: seq.translation,
        isSpeedPriority: false,
      });
    }
  }

  // Fallback on Day 1 before calibration: exclusively basic A1 starter sequences
  if (dynamic.length === 0) {
    for (const seq of FLUENCY_STARTER_SEQUENCES.filter((s) => s.cefr === "A1")) {
      dynamic.push({
        id: seq.id,
        cefr: seq.cefr,
        plain: seq.plain,
        syllableWords: [...seq.syllableWords],
        flattenedSyllables: buildFlattenedSyllables(seq.syllableWords),
        translation: seq.translation,
        isSpeedPriority: false,
      });
    }
  }

  dynamic.sort((a, b) => Number(b.isSpeedPriority) - Number(a.isSpeedPriority));
  const drills = dynamic.slice(0, maxItems);
  const slowPriorityCount = drills.filter((d) => d.isSpeedPriority).length;

  return { drills, slowPriorityCount };
}

function normalizeSpokenWord(raw: string): string {
  return raw
    .toLowerCase()
    .replaceAll("·", "")
    .replace(/[.,!?;:"'„“]/g, "")
    .trim();
}

export function evaluateSpokenShadowing(
  transcript: string,
  syllableWords: readonly string[],
  durationMs: number,
): SpokenShadowingEvaluation {
  const cleanSpokenSet = new Set(transcript.split(/\s+/).map(normalizeSpokenWord).filter(Boolean));

  let matchedSyllables = 0;
  let totalSyllables = 0;
  const missedWordIndices: number[] = [];

  syllableWords.forEach((wordSyl, idx) => {
    const sylCount = splitWordIntoSyllables(wordSyl).length;
    totalSyllables += sylCount;
    const normTarget = normalizeSpokenWord(wordSyl);
    if (cleanSpokenSet.has(normTarget)) {
      matchedSyllables += sylCount;
    } else {
      missedWordIndices.push(idx);
    }
  });

  const ratio = totalSyllables > 0 ? matchedSyllables / totalSyllables : 0;
  const accuracyPercent = Math.round(ratio * 100);
  const durationSeconds = Math.max(0.6, durationMs / 1000);
  const syllablesPerSecond = Number((matchedSyllables / durationSeconds).toFixed(1));

  return {
    statusCode:
      ratio >= PRONUNCIATION_PASS_RATIO
        ? SPEECH_RECOGNITION_CODES.MATCHED
        : SPEECH_RECOGNITION_CODES.PARTIAL,
    transcript: transcript.trim(),
    accuracyPercent,
    syllablesPerSecond,
    missedWordIndices,
  };
}
