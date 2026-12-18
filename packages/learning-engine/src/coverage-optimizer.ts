import { ALL_DERIVED_VERBS, NOUN_BY_ID, VERB_ROOTS, type VerbRoot } from "@helle/corpus";
import type { FsrsCardRecord } from "./fsrs-scheduler";

export const TARGET_BERLIN_WORD_FAMILIES = 3000 as const;
const MASTERY_STABILITY_FLOOR_DAYS = 3;
const CORE_FUNCTION_WORD_FAMILIES = 180;
const FAMILY_YIELD_PER_VERB = 13;
const FAMILY_YIELD_PER_NOUN = 9;
const FAMILY_YIELD_PER_AFFIX = 26;
const ZIPF_BASE_COVERAGE_PERCENT = 52;
const ZIPF_SPAN_PERCENT = 43;
const ZIPF_CURVE_EXPONENT = 0.58;
const ZIPF_MAX_CAP_PERCENT = 96.5;
const FREQ_WEIGHT_ANCHOR = 160;
const FREQ_WEIGHT_DIVISOR = 40;
const PREFIX_OVERLAP_BONUS_WEIGHT = 0.85;

export interface BerlinCoverageSnapshot {
  masteredLexemes: number;
  estimatedUnlockedFamilies: number;
  targetFamilies: typeof TARGET_BERLIN_WORD_FAMILIES;
  spokenCoveragePercent: number;
  nextHighestLeverageRoot: {
    root: VerbRoot;
    unlockedDerivativesGain: number;
  } | null;
}

export function computeBerlinCoverage(records: FsrsCardRecord[]): BerlinCoverageSnapshot {
  const masteredSet = new Set(
    records.filter((r) => r.stability >= MASTERY_STABILITY_FLOOR_DAYS).map((r) => r.lexemeId),
  );
  const masteredPrefixes = new Set<string>();
  let masteredVerbs = 0;
  let masteredNouns = 0;

  for (const d of ALL_DERIVED_VERBS) {
    if (masteredSet.has(d.id)) {
      masteredVerbs += 1;
      masteredPrefixes.add(d.prefixId);
    }
  }

  for (const id of masteredSet) {
    if (NOUN_BY_ID.has(id)) {
      masteredNouns += 1;
    }
  }

  const unlockedFromLexemes =
    masteredVerbs * FAMILY_YIELD_PER_VERB +
    masteredNouns * FAMILY_YIELD_PER_NOUN +
    masteredPrefixes.size * FAMILY_YIELD_PER_AFFIX;

  const estimatedUnlockedFamilies = Math.min(
    TARGET_BERLIN_WORD_FAMILIES,
    CORE_FUNCTION_WORD_FAMILIES + unlockedFromLexemes,
  );

  // Zipf spoken discourse curve calibrated to Paul Nation (2006): 2000 -> ~90%, 3000 -> 95%
  const ratio = estimatedUnlockedFamilies / TARGET_BERLIN_WORD_FAMILIES;
  const spokenCoveragePercent = Math.min(
    ZIPF_MAX_CAP_PERCENT,
    Math.round(
      (ZIPF_BASE_COVERAGE_PERCENT + ZIPF_SPAN_PERCENT * Math.pow(ratio, ZIPF_CURVE_EXPONENT)) * 10,
    ) / 10,
  );

  let bestRoot: VerbRoot | null = null;
  let bestScore = -1;
  let bestGain = 0;

  for (const root of VERB_ROOTS) {
    const unmastered = root.derivatives.filter((d) => !masteredSet.has(d.id));
    if (unmastered.length === 0) continue;
    const prefixOverlapBonus = unmastered.filter((d) => masteredPrefixes.has(d.prefixId)).length;
    const freqWeight = Math.max(1, (FREQ_WEIGHT_ANCHOR - root.frequencyRank) / FREQ_WEIGHT_DIVISOR);
    const score =
      (unmastered.length + prefixOverlapBonus * PREFIX_OVERLAP_BONUS_WEIGHT) * freqWeight;
    if (score > bestScore) {
      bestScore = score;
      bestRoot = root;
      bestGain = unmastered.length;
    }
  }

  return {
    masteredLexemes: masteredSet.size,
    estimatedUnlockedFamilies,
    targetFamilies: TARGET_BERLIN_WORD_FAMILIES,
    spokenCoveragePercent,
    nextHighestLeverageRoot: bestRoot
      ? { root: bestRoot, unlockedDerivativesGain: bestGain }
      : null,
  };
}
