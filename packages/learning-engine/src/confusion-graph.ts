export interface ConfusionEdge {
  pairKey: string;
  leftId: string;
  rightId: string;
  category: "PREFIX" | "CASE_PIN" | "STRESS_SHIFT" | "ROOT_SIMILARITY";
  occurrences: number;
  lastSeenIso: string;
}

export const BUILTIN_CONFUSION_NEIGHBORS: Record<
  string,
  { partnerId: string; category: ConfusionEdge["category"] }
> = {
  pfx_an_sep: { partnerId: "pfx_auf_sep", category: "PREFIX" },
  pfx_auf_sep: { partnerId: "pfx_aus_sep", category: "PREFIX" },
  pfx_aus_sep: { partnerId: "pfx_ein_sep", category: "PREFIX" },
  pfx_ver_insep: { partnerId: "pfx_vor_sep", category: "PREFIX" },
  lex_v_umfahren_sep_01: { partnerId: "lex_v_umfahren_insep_01", category: "STRESS_SHIFT" },
  lex_v_umfahren_insep_01: { partnerId: "lex_v_umfahren_sep_01", category: "STRESS_SHIFT" },
  lex_v_uebersetzen_sep_01: { partnerId: "lex_v_uebersetzen_insep_01", category: "STRESS_SHIFT" },
  lex_v_uebersetzen_insep_01: { partnerId: "lex_v_uebersetzen_sep_01", category: "STRESS_SHIFT" },
  root_v_stellen: { partnerId: "root_v_stehen", category: "ROOT_SIMILARITY" },
  root_v_druecken: { partnerId: "root_v_drucken", category: "ROOT_SIMILARITY" },
};

export function canonicalPairKey(a: string, b: string): [string, string, string] {
  return a < b ? [`${a}::${b}`, a, b] : [`${b}::${a}`, b, a];
}

export function recordConfusionEvent(
  existing: ConfusionEdge[],
  targetId: string,
  confusedWithId?: string,
  now = new Date(),
): ConfusionEdge[] {
  const neighbor = confusedWithId
    ? { partnerId: confusedWithId, category: "PREFIX" as const }
    : BUILTIN_CONFUSION_NEIGHBORS[targetId];
  if (!neighbor) return existing;

  const [pairKey, leftId, rightId] = canonicalPairKey(targetId, neighbor.partnerId);
  const next = [...existing];
  const idx = next.findIndex((e) => e.pairKey === pairKey);

  if (idx >= 0) {
    const cur = next[idx]!;
    next[idx] = {
      ...cur,
      occurrences: cur.occurrences + 1,
      lastSeenIso: now.toISOString(),
    };
  } else {
    next.push({
      pairKey,
      leftId,
      rightId,
      category: neighbor.category,
      occurrences: 1,
      lastSeenIso: now.toISOString(),
    });
  }

  return next.sort((a, b) => b.occurrences - a.occurrences);
}
