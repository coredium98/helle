import { ANSWER_OUTCOME_CODES, type AnswerOutcomeCode } from "@helle/i18n";
import {
  getTargetLanguageDescriptor,
  SEGMENTATION_STRATEGY_CODES,
  TARGET_LANGUAGE_CODES,
  TUNISIAN_ARABIC_BRIDGE_CONFIG,
  type TargetLanguageCode,
} from "./descriptors";

const PUNCTUATION_STRIP_REGEX = /[.,!?;:"'«»„“”()[\]؟،؛]/g;

function isArabicHarakatOrTatweel(ch: string): boolean {
  const cp = ch.codePointAt(0);
  if (cp === undefined) return false;
  return (
    cp === 0x0640 ||
    (cp >= 0x064b && cp <= 0x065f) ||
    cp === 0x0670 ||
    (cp >= 0x06d6 && cp <= 0x06ed)
  );
}

export function stripArabicHarakat(input: string): string {
  let result = "";
  for (const ch of input) {
    if (!isArabicHarakatOrTatweel(ch)) {
      result += ch;
    }
  }
  return result;
}

export interface DisplayMorphemeSpan {
  readonly text: string;
  readonly isRootHighlight: boolean;
}

/**
 * Formats a target-language word without ever breaking cursive Arabic ligatures.
 * - For Latin scripts (German, French): preserves or strips middle-dot `·` syllable markers.
 * - For Arabic (`RTL`): strips any accidental `·` so joined Arabic letters remain 100% connected,
 *   and optionally toggles harakat short-vowel diacritics (`showDiacritics`).
 */
export function formatTargetScriptWord(options: {
  rawWord: string;
  targetLanguage: TargetLanguageCode;
  showSegmentation: boolean;
  showDiacritics: boolean;
}): string {
  const descriptor = getTargetLanguageDescriptor(options.targetLanguage);
  if (
    descriptor.segmentationStrategy === SEGMENTATION_STRATEGY_CODES.LIGATURE_SAFE_ROOT_HIGHLIGHT
  ) {
    const withoutBreakingDots = options.rawWord.replaceAll("·", "");
    return options.showDiacritics ? withoutBreakingDots : stripArabicHarakat(withoutBreakingDots);
  }
  return options.showSegmentation ? options.rawWord : options.rawWord.replaceAll("·", "");
}

/**
 * Maps a triconsonantal Arabic root (e.g. ["ك", "ت", "ب"]) onto base grapheme clusters of a word
 * without inserting separator glyphs that would sever Arabic contextual shaping.
 */
export function highlightArabicRootClusters(
  arabicWord: string,
  rootConsonants: readonly string[],
  showDiacritics = true,
): DisplayMorphemeSpan[] {
  const cleanWord = formatTargetScriptWord({
    rawWord: arabicWord,
    targetLanguage: TARGET_LANGUAGE_CODES.ARABIC,
    showSegmentation: true,
    showDiacritics,
  });

  const normalizedRoots = rootConsonants.map((c) => normalizeArabicSkeleton(c));
  let rootCursor = 0;
  const clusters: DisplayMorphemeSpan[] = [];

  for (const ch of cleanWord) {
    if (isArabicHarakatOrTatweel(ch)) {
      const prev = clusters[clusters.length - 1];
      if (prev) {
        clusters[clusters.length - 1] = {
          text: prev.text + ch,
          isRootHighlight: prev.isRootHighlight,
        };
        continue;
      }
    }

    const skel = normalizeArabicSkeleton(ch);
    const expectedRoot = normalizedRoots[rootCursor];
    const isMatch = Boolean(expectedRoot && skel === expectedRoot);
    if (isMatch) {
      rootCursor += 1;
    }
    clusters.push({ text: ch, isRootHighlight: isMatch });
  }

  return clusters;
}

export function normalizeArabicSkeleton(input: string): string {
  return stripArabicHarakat(input)
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ؤئ]/g, "ء");
}

/**
 * Converts Tunisian Arabizi digits (`3aychek`, `ma na3rafch`, `7lib`, `9ahwa`) into their
 * pharyngeal/uvular Arabic consonant equivalents when a learner types chat transliteration.
 */
export function decodeTunisianArabiziDigits(input: string): string {
  let out = input;
  for (const [digit, arabicLetter] of Object.entries(
    TUNISIAN_ARABIC_BRIDGE_CONFIG.arabiziDigitMap,
  )) {
    out = out.replaceAll(digit, arabicLetter);
  }
  return out;
}

function isSingleAdjacentTransposition(a: string, b: string): boolean {
  if (a.length !== b.length || a.length < 2 || a === b) return false;
  const diffs: number[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diffs.push(i);
  }
  if (diffs.length !== 2) return false;
  const i0 = diffs[0];
  const i1 = diffs[1];
  if (i0 === undefined || i1 === undefined || i1 !== i0 + 1) return false;
  return a[i0] === b[i1] && a[i1] === b[i0];
}

function cleanTokens(raw: string): string {
  return raw.trim().replaceAll("·", "").replace(PUNCTUATION_STRIP_REGEX, "").replace(/\s+/g, " ");
}

const ARABIC_EMPHATIC_CONFUSION_MAP: Readonly<Record<string, string>> = {
  ط: "ت",
  ض: "د",
  ص: "س",
  ظ: "ذ",
  ح: "ه",
  ق: "ك",
  ع: "ء",
};

function collapseArabicEmphatics(skeleton: string): string {
  let out = "";
  for (const ch of skeleton) {
    out += ARABIC_EMPHATIC_CONFUSION_MAP[ch] ?? ch;
  }
  return out;
}

export interface TargetOrthographyEvaluation {
  readonly outcomeCode: AnswerOutcomeCode;
  readonly isAccepted: boolean;
  readonly suggestedFsrsGrade: 1 | 2 | 3 | 4;
}

export interface LanguageOrthographyPlugin {
  readonly language: TargetLanguageCode;
  evaluate(userAnswer: string, expectedTarget: string): TargetOrthographyEvaluation;
}

export const germanBasicOrthographyPlugin: LanguageOrthographyPlugin = {
  language: TARGET_LANGUAGE_CODES.GERMAN,
  evaluate(userAnswer: string, expectedTarget: string): TargetOrthographyEvaluation {
    const u = cleanTokens(userAnswer).toLowerCase();
    const e = cleanTokens(expectedTarget).toLowerCase();
    if (!u) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
        isAccepted: false,
        suggestedFsrsGrade: 1,
      };
    }
    if (u === e) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.EXACT_MATCH,
        isAccepted: true,
        suggestedFsrsGrade: 4,
      };
    }
    const foldDe = (s: string): string =>
      s.replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").replaceAll("ß", "ss");
    const stripDe = (s: string): string =>
      s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replaceAll("ß", "ss");
    if (foldDe(u) === foldDe(e) || stripDe(u) === stripDe(e)) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION,
        isAccepted: true,
        suggestedFsrsGrade: 3,
      };
    }
    if (isSingleAdjacentTransposition(u, e)) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION,
        isAccepted: true,
        suggestedFsrsGrade: 3,
      };
    }
    return {
      outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
      isAccepted: false,
      suggestedFsrsGrade: 1,
    };
  },
};

export const frenchOrthographyPlugin: LanguageOrthographyPlugin = {
  language: TARGET_LANGUAGE_CODES.FRENCH,
  evaluate(userAnswer: string, expectedTarget: string): TargetOrthographyEvaluation {
    const normApos = (s: string): string => s.replaceAll("’", "'");
    const u = cleanTokens(normApos(userAnswer)).toLowerCase();
    const e = cleanTokens(normApos(expectedTarget)).toLowerCase();
    if (!u) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
        isAccepted: false,
        suggestedFsrsGrade: 1,
      };
    }
    if (u === e) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.EXACT_MATCH,
        isAccepted: true,
        suggestedFsrsGrade: 4,
      };
    }
    const foldFr = (s: string): string =>
      s
        .replaceAll("œ", "oe")
        .replaceAll("æ", "ae")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (foldFr(u) === foldFr(e)) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION,
        isAccepted: true,
        suggestedFsrsGrade: 3,
      };
    }
    if (isSingleAdjacentTransposition(u, e)) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION,
        isAccepted: true,
        suggestedFsrsGrade: 3,
      };
    }
    return {
      outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
      isAccepted: false,
      suggestedFsrsGrade: 1,
    };
  },
};

export const arabicTunisianOrthographyPlugin: LanguageOrthographyPlugin = {
  language: TARGET_LANGUAGE_CODES.ARABIC,
  evaluate(userAnswer: string, expectedTarget: string): TargetOrthographyEvaluation {
    const uRaw = cleanTokens(userAnswer);
    const eRaw = cleanTokens(expectedTarget);
    if (!uRaw) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
        isAccepted: false,
        suggestedFsrsGrade: 1,
      };
    }
    if (uRaw === eRaw || stripArabicHarakat(uRaw) === stripArabicHarakat(eRaw)) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.EXACT_MATCH,
        isAccepted: true,
        suggestedFsrsGrade: 4,
      };
    }
    const uSkel = normalizeArabicSkeleton(decodeTunisianArabiziDigits(uRaw));
    const eSkel = normalizeArabicSkeleton(eRaw);
    if (uSkel === eSkel) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION,
        isAccepted: true,
        suggestedFsrsGrade: 3,
      };
    }
    if (
      isSingleAdjacentTransposition(uSkel, eSkel) ||
      collapseArabicEmphatics(uSkel) === collapseArabicEmphatics(eSkel)
    ) {
      return {
        outcomeCode: ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION,
        isAccepted: true,
        suggestedFsrsGrade: 2,
      };
    }
    return {
      outcomeCode: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
      isAccepted: false,
      suggestedFsrsGrade: 1,
    };
  },
};

const ORTHOGRAPHY_PLUGINS: Readonly<Record<TargetLanguageCode, LanguageOrthographyPlugin>> = {
  de: germanBasicOrthographyPlugin,
  fr: frenchOrthographyPlugin,
  ar: arabicTunisianOrthographyPlugin,
};

export function getOrthographyPlugin(language: TargetLanguageCode): LanguageOrthographyPlugin {
  return ORTHOGRAPHY_PLUGINS[language];
}
