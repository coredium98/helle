import { STRONG_CLASS1_ABLAUT_STEMS, stripPrefixHyphen } from "@helle/corpus";
import { ANSWER_OUTCOME_CODES, type AnswerOutcomeCode } from "@helle/i18n";

export interface TokenComparisonBrick {
  expectedToken: string;
  userToken: string;
  isDivergent: boolean;
}

export interface WrittenEvaluation {
  outcome: AnswerOutcomeCode;
  preserveGrammarCredit: boolean;
  suggestedFsrsGrade: 1 | 3;
  divergentTokenIndex: number;
  bricks: TokenComparisonBrick[];
}

function cleanCompare(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function foldGermanAscii(cleanedText: string): string {
  return cleanedText
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

function isStrongAblautTenseSwap(userWord: string, expectedWord: string): boolean {
  for (const stem of STRONG_CLASS1_ABLAUT_STEMS) {
    const expHasPres = expectedWord.includes(stem.presentSub);
    const usrHasPast = userWord.includes(stem.pastSub);
    const expHasPast = expectedWord.includes(stem.pastSub);
    const usrHasPres = userWord.includes(stem.presentSub);
    if ((expHasPres && usrHasPast) || (expHasPast && usrHasPres)) {
      return true;
    }
  }
  return false;
}

function isSingleAdjacentTransposition(a: string, b: string): boolean {
  if (a.length !== b.length || a.length < 3) return false;
  if (isStrongAblautTenseSwap(a, b)) return false;

  const diffs: number[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diffs.push(i);
  }
  if (diffs.length !== 2) return false;
  const first = diffs[0];
  const second = diffs[1];
  if (first === undefined || second === undefined) return false;
  // Never forgive final grammatical case/person inflection swaps (e.g. den vs dem)
  if (second === a.length - 1) return false;
  return second === first + 1 && a[first] === b[second] && a[second] === b[first];
}

function buildTokenBricks(
  expRawTokens: string[],
  userRawTokens: string[],
  divergentIndex: number,
): TokenComparisonBrick[] {
  return expRawTokens.map((expectedToken, idx) => ({
    expectedToken,
    userToken: userRawTokens[idx] ?? "",
    isDivergent:
      idx === divergentIndex || (divergentIndex === -1 ? false : userRawTokens[idx] === undefined),
  }));
}

export function evaluateWrittenGerman(
  userInput: string,
  expectedGerman: string,
  separablePrefixHint?: string,
): WrittenEvaluation {
  const cleanUser = cleanCompare(userInput);
  const cleanExpected = cleanCompare(expectedGerman);
  const expDisplayTokens = expectedGerman.trim().split(/\s+/).filter(Boolean);
  const userDisplayTokens = userInput.trim().split(/\s+/).filter(Boolean);

  if (cleanUser === cleanExpected) {
    return {
      outcome: ANSWER_OUTCOME_CODES.EXACT_MATCH,
      preserveGrammarCredit: true,
      suggestedFsrsGrade: 3,
      divergentTokenIndex: -1,
      bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, -1),
    };
  }

  const userTokens = cleanUser.length > 0 ? cleanUser.split(" ") : [];
  const expTokens = cleanExpected.split(" ");

  if (foldGermanAscii(cleanUser) === foldGermanAscii(cleanExpected)) {
    const diacriticIdx = expTokens.findIndex((tok, idx) => tok !== (userTokens[idx] ?? ""));
    const resolvedIdx = diacriticIdx >= 0 ? diacriticIdx : 0;
    return {
      outcome: ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION,
      preserveGrammarCredit: true,
      suggestedFsrsGrade: 3,
      divergentTokenIndex: resolvedIdx,
      bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, resolvedIdx),
    };
  }

  // Detect unsplit separable verb in a V2 main clause (e.g. "Der Zug ankommt..." instead of "kommt ... an")
  const pfxNoDash = separablePrefixHint
    ? stripPrefixHyphen(separablePrefixHint).toLowerCase()
    : expTokens.length >= 3
      ? (expTokens[expTokens.length - 1] ?? "")
      : "";
  if (
    pfxNoDash.length >= 2 &&
    expTokens[expTokens.length - 1] === pfxNoDash &&
    userTokens[userTokens.length - 1] !== pfxNoDash &&
    userTokens.some((tok) => tok.startsWith(pfxNoDash) && tok.length > pfxNoDash.length + 2)
  ) {
    const unsplitIdx = expTokens.length - 1;
    return {
      outcome: ANSWER_OUTCOME_CODES.UNSPLIT_SEPARABLE,
      preserveGrammarCredit: false,
      suggestedFsrsGrade: 1,
      divergentTokenIndex: unsplitIdx,
      bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, unsplitIdx),
    };
  }

  if (userTokens.length === expTokens.length) {
    let transpositionCount = 0;
    let ablautCount = 0;
    let mismatchCount = 0;
    let firstDivergent = -1;

    for (let idx = 0; idx < expTokens.length; idx++) {
      const u = userTokens[idx] ?? "";
      const e = expTokens[idx] ?? "";
      if (u === e) continue;
      if (firstDivergent === -1) firstDivergent = idx;
      if (isStrongAblautTenseSwap(u, e)) {
        ablautCount += 1;
      } else if (isSingleAdjacentTransposition(u, e)) {
        transpositionCount += 1;
      } else {
        mismatchCount += 1;
      }
    }

    const divIdx = firstDivergent >= 0 ? firstDivergent : 0;

    if (ablautCount >= 1 && mismatchCount === 0) {
      return {
        outcome: ANSWER_OUTCOME_CODES.ABLAUT_TENSE_MIXUP,
        preserveGrammarCredit: false,
        suggestedFsrsGrade: 1,
        divergentTokenIndex: divIdx,
        bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, divIdx),
      };
    }

    if (transpositionCount === 1 && mismatchCount === 0 && ablautCount === 0) {
      return {
        outcome: ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION,
        preserveGrammarCredit: true,
        suggestedFsrsGrade: 3,
        divergentTokenIndex: divIdx,
        bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, divIdx),
      };
    }

    return {
      outcome: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
      preserveGrammarCredit: false,
      suggestedFsrsGrade: 1,
      divergentTokenIndex: divIdx,
      bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, divIdx),
    };
  }

  const firstDiff = expTokens.findIndex((tok, idx) => tok !== (userTokens[idx] ?? ""));
  const fallbackIdx = firstDiff >= 0 ? firstDiff : 0;
  return {
    outcome: ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH,
    preserveGrammarCredit: false,
    suggestedFsrsGrade: 1,
    divergentTokenIndex: fallbackIdx,
    bricks: buildTokenBricks(expDisplayTokens, userDisplayTokens, fallbackIdx),
  };
}
