import {
  ALL_DERIVED_VERBS,
  DERIVED_VERB_BY_ID,
  DERIVED_VERBS_BY_SURFACE,
  DIRECT_LEXEME_CONFUSION_PARTNERS,
  NOUN_BY_ID,
  NOUN_BY_LOWER_SURFACE,
  NOUN_ENTRIES,
  ROOT_CONFUSION_PARTNERS,
} from "@helle/corpus";

export type ConfusionCategory = "PREFIX" | "CASE_PIN" | "STRESS_SHIFT" | "ROOT_SIMILARITY";

export interface ConfusionEdge {
  pairKey: string;
  leftId: string;
  rightId: string;
  category: ConfusionCategory;
  occurrences: number;
  lastSeenIso: string;
}

export function canonicalPairKey(a: string, b: string): [string, string, string] {
  return a < b ? [`${a}::${b}`, a, b] : [`${b}::${a}`, b, a];
}

export function resolveConfusablePartner(
  targetId: string,
  wrongUserInput?: string,
): { partnerId: string; category: ConfusionCategory } | null {
  const cleanWrong = wrongUserInput
    ?.trim()
    .toLowerCase()
    .replace(/[.,!?]/g, "");

  if (cleanWrong) {
    const surfaceVerbs = DERIVED_VERBS_BY_SURFACE.get(cleanWrong);
    const otherVerb = surfaceVerbs?.find((v) => v.id !== targetId);
    if (otherVerb) {
      const targetVerb = DERIVED_VERB_BY_ID.get(targetId);
      const cat: ConfusionCategory =
        targetVerb?.pairLexemeId === otherVerb.id
          ? "STRESS_SHIFT"
          : targetVerb?.rootId === otherVerb.rootId
            ? "PREFIX"
            : "ROOT_SIMILARITY";
      return { partnerId: otherVerb.id, category: cat };
    }

    const strippedNoun = cleanWrong.replace(/^(der|die|das)\s+/i, "");
    const otherNoun = NOUN_BY_LOWER_SURFACE.get(strippedNoun);
    if (otherNoun && otherNoun.id !== targetId) {
      return { partnerId: otherNoun.id, category: "CASE_PIN" };
    }
  }

  const direct = DIRECT_LEXEME_CONFUSION_PARTNERS[targetId];
  if (direct) return direct;

  const verb = DERIVED_VERB_BY_ID.get(targetId);
  if (verb) {
    if (verb.pairLexemeId && DERIVED_VERB_BY_ID.has(verb.pairLexemeId)) {
      return { partnerId: verb.pairLexemeId, category: "STRESS_SHIFT" };
    }

    const sameRootSibling = ALL_DERIVED_VERBS.find(
      (candidate) => candidate.rootId === verb.rootId && candidate.id !== verb.id,
    );
    if (sameRootSibling) {
      return { partnerId: sameRootSibling.id, category: "PREFIX" };
    }

    const partnerRootId = ROOT_CONFUSION_PARTNERS[verb.rootId];
    if (partnerRootId) {
      const cousin = ALL_DERIVED_VERBS.find((c) => c.rootId === partnerRootId);
      if (cousin) {
        return { partnerId: cousin.id, category: "ROOT_SIMILARITY" };
      }
    }
  }

  const noun = NOUN_BY_ID.get(targetId);
  if (noun) {
    const contrastGender = NOUN_ENTRIES.find(
      (n) => n.id !== noun.id && n.gender !== noun.gender && n.cefr === noun.cefr,
    );
    if (contrastGender) {
      return { partnerId: contrastGender.id, category: "CASE_PIN" };
    }
  }

  return null;
}

export function recordConfusionEvent(
  existing: ConfusionEdge[],
  targetId: string,
  confusedWithOrWrongInput?: string,
  now = new Date(),
): ConfusionEdge[] {
  const explicitPartner =
    confusedWithOrWrongInput &&
    (DERIVED_VERB_BY_ID.has(confusedWithOrWrongInput) || NOUN_BY_ID.has(confusedWithOrWrongInput))
      ? { partnerId: confusedWithOrWrongInput, category: "PREFIX" as const }
      : resolveConfusablePartner(targetId, confusedWithOrWrongInput);

  if (!explicitPartner || explicitPartner.partnerId === targetId) return existing;

  const [pairKey, leftId, rightId] = canonicalPairKey(targetId, explicitPartner.partnerId);
  const idx = existing.findIndex((e) => e.pairKey === pairKey);

  const next = existing.map((edge, i) =>
    i === idx
      ? {
          ...edge,
          occurrences: edge.occurrences + 1,
          lastSeenIso: now.toISOString(),
        }
      : edge,
  );

  if (idx < 0) {
    next.push({
      pairKey,
      leftId,
      rightId,
      category: explicitPartner.category,
      occurrences: 1,
      lastSeenIso: now.toISOString(),
    });
  }

  return next.sort((a, b) => b.occurrences - a.occurrences);
}
