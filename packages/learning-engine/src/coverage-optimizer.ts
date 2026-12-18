import { NOUN_ENTRIES, VERB_ROOTS, type VerbRoot } from "@helle/corpus";
import type { FsrsCardRecord } from "./fsrs-scheduler";

export interface BerlinCoverageSnapshot {
  masteredLexemes: number;
  estimatedUnlockedFamilies: number;
  targetFamilies: 3000;
  spokenCoveragePercent: number;
  nextHighestLeverageRoot: {
    root: VerbRoot;
    unlockedDerivativesGain: number;
  } | null;
}

export function computeBerlinCoverage(records: FsrsCardRecord[]): BerlinCoverageSnapshot {
  const masteredSet = new Set(records.filter((r) => r.stability >= 4).map((r) => r.lexemeId));
  const masteredPrefixes = new Set<string>();

  for (const root of VERB_ROOTS) {
    for (const d of root.derivatives) {
      if (masteredSet.has(d.id)) {
        masteredPrefixes.add(d.prefixId);
      }
    }
  }

  // Morphological family multiplier: each mastered root + prefix unlocks productive noun/adjective families
  const baseFamilies = 180; // Core function words / pronouns / articles
  const unlockedFromLexemes = masteredSet.size * 14 + masteredPrefixes.size * 28;
  const estimatedUnlockedFamilies = Math.min(3000, baseFamilies + unlockedFromLexemes);

  // Zipf spoken discourse curve calibrated to Paul Nation (2006): 2000 -> ~90%, 3000 -> 95%
  const ratio = estimatedUnlockedFamilies / 3000;
  const spokenCoveragePercent = Math.min(
    96.5,
    Math.round((52 + 43 * Math.pow(ratio, 0.58)) * 10) / 10,
  );

  let bestRoot: VerbRoot | null = null;
  let bestScore = -1;
  let bestGain = 0;

  for (const root of VERB_ROOTS) {
    const unmastered = root.derivatives.filter((d) => !masteredSet.has(d.id));
    if (unmastered.length === 0) continue;
    const prefixOverlapBonus = unmastered.filter((d) => masteredPrefixes.has(d.prefixId)).length;
    const freqWeight = Math.max(1, (160 - root.frequencyRank) / 40);
    const score = (unmastered.length + prefixOverlapBonus * 0.8) * freqWeight;
    if (score > bestScore) {
      bestScore = score;
      bestRoot = root;
      bestGain = unmastered.length;
    }
  }

  return {
    masteredLexemes: masteredSet.size,
    estimatedUnlockedFamilies,
    targetFamilies: 3000,
    spokenCoveragePercent,
    nextHighestLeverageRoot: bestRoot
      ? { root: bestRoot, unlockedDerivativesGain: bestGain }
      : null,
  };
}

export function totalAvailableCoreItems(): number {
  return VERB_ROOTS.reduce((s, r) => s + r.derivatives.length, 0) + NOUN_ENTRIES.length;
}
