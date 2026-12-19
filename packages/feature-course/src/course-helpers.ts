import {
  ADJECTIVE_BY_ID,
  DERIVED_VERB_BY_ID,
  formatSyllableDisplay,
  FOUNDATION_BY_ID,
  NOUN_BY_ID,
  type UnitActiveRecall,
  type UnitDistractorAssembly,
} from "@helle/corpus";
import { ANSWER_OUTCOME_CODES, type UiLocale } from "@helle/i18n";
import { evaluateWrittenGerman, type WrittenEvaluation } from "@helle/learning-engine";

export interface ResolvedEssentialCard {
  readonly id: string;
  readonly germanDisplay: string;
  readonly spokenDe: string;
  readonly phonetics: string;
  readonly meaning: string;
  readonly bridge: string;
  readonly exampleDe: string;
  readonly exampleTrans: string;
  readonly badge: string;
}

export function resolveUnitLexemeCard(
  id: string,
  locale: UiLocale,
  showDots: boolean,
): ResolvedEssentialCard | null {
  const fnd = FOUNDATION_BY_ID.get(id);
  if (fnd) {
    return {
      id: fnd.id,
      germanDisplay: formatSyllableDisplay(fnd.german, showDots),
      spokenDe: fnd.exampleDe,
      phonetics: fnd.phonetics[locale],
      meaning: fnd.meaning[locale],
      bridge: fnd.l1Bridge[locale],
      exampleDe: fnd.exampleDe,
      exampleTrans: fnd.exampleTranslation[locale],
      badge: fnd.cefr,
    };
  }
  const verb = DERIVED_VERB_BY_ID.get(id);
  if (verb) {
    return {
      id: verb.id,
      germanDisplay: formatSyllableDisplay(verb.syllables, showDots),
      spokenDe: verb.verb,
      phonetics: verb.phonetics[locale],
      meaning: verb.natural[locale],
      bridge: verb.l1Bridge[locale],
      exampleDe: verb.clauses.hauptsatz.germanPlain,
      exampleTrans: verb.clauses.hauptsatz.natural[locale],
      badge: `${verb.cefr} · ${verb.separability === "SEPARABLE" ? "Trennbar" : locale === "fr" ? "Verbe" : "Verb"}`,
    };
  }
  const noun = NOUN_BY_ID.get(id);
  if (noun) {
    return {
      id: noun.id,
      germanDisplay: `${noun.article} ${formatSyllableDisplay(noun.syllables, showDots)}`,
      spokenDe: `${noun.article} ${noun.noun}`,
      phonetics: noun.plural,
      meaning: noun.meaning[locale],
      bridge: noun.l1Bridge?.[locale] ?? "",
      exampleDe: noun.berlinExample.de,
      exampleTrans: noun.berlinExample.translation[locale],
      badge: `${noun.cefr} · ${noun.article}`,
    };
  }
  const adj = ADJECTIVE_BY_ID.get(id);
  if (adj) {
    return {
      id: adj.id,
      germanDisplay: formatSyllableDisplay(adj.syllables, showDots),
      spokenDe: adj.lemma,
      phonetics: adj.cefr,
      meaning: adj.meaning[locale],
      bridge: adj.l1Bridge?.[locale] ?? "",
      exampleDe: adj.berlinExample.de,
      exampleTrans: adj.berlinExample.translation[locale],
      badge: adj.cefr,
    };
  }
  return null;
}

export function deterministicBrickOrder(bricks: readonly string[], seed: string): string[] {
  const indexed = bricks.map((b, i) => {
    let hash = (i + 3) * 37;
    for (let c = 0; c < seed.length; c++) {
      hash = (hash * 31 + seed.charCodeAt(c) + b.charCodeAt(c % b.length)) % 8191;
    }
    return { b, hash };
  });
  const sorted = [...indexed].sort((a, b) => a.hash - b.hash).map((x) => x.b);
  if (sorted.join(" ") === bricks.join(" ") && sorted.length >= 2) {
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    if (first !== undefined && last !== undefined) {
      sorted[0] = last;
      sorted[sorted.length - 1] = first;
    }
  }
  return sorted;
}

export function buildAssemblyTokenPool(ex: UnitDistractorAssembly): string[] {
  return deterministicBrickOrder([...ex.targetTokens, ...ex.distractorTokens], ex.id);
}

export function isAssemblySequenceExact(
  ex: UnitDistractorAssembly,
  pickedTokens: readonly string[],
): boolean {
  if (pickedTokens.length !== ex.targetTokens.length) {
    return false;
  }
  return pickedTokens.every((token, index) => token === ex.targetTokens[index]);
}

export function isPersistedAssemblySolved(
  ex: UnitDistractorAssembly,
  pickedIndices: readonly number[] | undefined,
): boolean {
  if (!pickedIndices || pickedIndices.length !== ex.targetTokens.length) {
    return false;
  }
  const pool = buildAssemblyTokenPool(ex);
  const pickedTokens = pickedIndices.map((idx) => pool[idx] ?? "");
  return isAssemblySequenceExact(ex, pickedTokens);
}

export function findPickedDistractors(
  ex: UnitDistractorAssembly,
  pickedTokens: readonly string[],
): string[] {
  const allowedCounts = new Map<string, number>();
  for (const target of ex.targetTokens) {
    allowedCounts.set(target, (allowedCounts.get(target) ?? 0) + 1);
  }
  const intruders: string[] = [];
  for (const tok of pickedTokens) {
    const remaining = allowedCounts.get(tok) ?? 0;
    if (remaining > 0) {
      allowedCounts.set(tok, remaining - 1);
    } else if (!intruders.includes(tok)) {
      intruders.push(tok);
    }
  }
  return intruders;
}

export function evaluateRecallAttempt(
  ex: UnitActiveRecall,
  rawUserInput: string,
): WrittenEvaluation {
  const candidates = [ex.expectedAnswerDe, ...(ex.acceptedVariantsDe ?? [])];
  let bestResult: WrittenEvaluation | null = null;

  for (const candidate of candidates) {
    const current = evaluateWrittenGerman(rawUserInput, candidate);
    if (current.outcome === ANSWER_OUTCOME_CODES.EXACT_MATCH) {
      return current;
    }
    if (current.preserveGrammarCredit && (!bestResult || !bestResult.preserveGrammarCredit)) {
      bestResult = current;
    } else if (!bestResult) {
      bestResult = current;
    }
  }

  return bestResult ?? evaluateWrittenGerman(rawUserInput, ex.expectedAnswerDe);
}
