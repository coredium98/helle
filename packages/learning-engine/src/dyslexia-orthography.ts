export type OrthographicOutcome =
  | "ANSWER_EXACT_MATCH"
  | "ANSWER_DIACRITIC_APPROXIMATION"
  | "ANSWER_SPELLING_TRANSPOSITION"
  | "ANSWER_GRAMMAR_MISMATCH";

export interface WrittenEvaluation {
  outcome: OrthographicOutcome;
  preserveGrammarCredit: boolean;
  suggestedFsrsGrade: 1 | 3;
  divergentTokenIndex: number;
}

function normalizeGermanAscii(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[.,!?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanCompare(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isSingleAdjacentTransposition(a: string, b: string): boolean {
  if (a.length !== b.length || a.length < 3) return false;
  const diffs: number[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diffs.push(i);
  }
  if (diffs.length !== 2) return false;
  const [i, j] = [diffs[0]!, diffs[1]!];
  // Never forgive final grammatical case/person inflection swaps (e.g. den vs dem)
  if (j === a.length - 1) return false;
  return j === i + 1 && a[i] === b[j] && a[j] === b[i];
}

export function evaluateWrittenGerman(
  userInput: string,
  expectedGerman: string,
): WrittenEvaluation {
  const cleanUser = cleanCompare(userInput);
  const cleanExpected = cleanCompare(expectedGerman);

  if (cleanUser === cleanExpected) {
    return {
      outcome: "ANSWER_EXACT_MATCH",
      preserveGrammarCredit: true,
      suggestedFsrsGrade: 3,
      divergentTokenIndex: -1,
    };
  }

  if (normalizeGermanAscii(userInput) === normalizeGermanAscii(expectedGerman)) {
    return {
      outcome: "ANSWER_DIACRITIC_APPROXIMATION",
      preserveGrammarCredit: true,
      suggestedFsrsGrade: 3,
      divergentTokenIndex: 0,
    };
  }

  const userTokens = cleanUser.split(" ");
  const expTokens = cleanExpected.split(" ");

  if (userTokens.length === expTokens.length) {
    let transpositionCount = 0;
    let mismatchCount = 0;
    let firstDivergent = -1;

    for (let idx = 0; idx < expTokens.length; idx++) {
      const u = userTokens[idx]!;
      const e = expTokens[idx]!;
      if (u === e) continue;
      if (firstDivergent === -1) firstDivergent = idx;
      if (isSingleAdjacentTransposition(u, e)) {
        transpositionCount += 1;
      } else {
        mismatchCount += 1;
      }
    }

    if (transpositionCount === 1 && mismatchCount === 0) {
      return {
        outcome: "ANSWER_SPELLING_TRANSPOSITION",
        preserveGrammarCredit: true,
        suggestedFsrsGrade: 3,
        divergentTokenIndex: firstDivergent,
      };
    }

    return {
      outcome: "ANSWER_GRAMMAR_MISMATCH",
      preserveGrammarCredit: false,
      suggestedFsrsGrade: 1,
      divergentTokenIndex: firstDivergent >= 0 ? firstDivergent : 0,
    };
  }

  return {
    outcome: "ANSWER_GRAMMAR_MISMATCH",
    preserveGrammarCredit: false,
    suggestedFsrsGrade: 1,
    divergentTokenIndex: 0,
  };
}
