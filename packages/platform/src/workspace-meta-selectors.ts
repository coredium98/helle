import {
  ADJECTIVE_ENTRIES,
  ALL_DERIVED_VERBS,
  BERLIN_DIALOGUES,
  CORNELSEN_TOPIC_BY_ID,
  CORNELSEN_TOPICS,
  COURSE_UNIT_BY_ID,
  COURSE_UNITS,
  DERIVED_VERB_BY_ID,
  GRAMMAR_MODULE_BY_ID,
  GRAMMAR_THEORY_MODULES,
  normalizeCourseUnitId,
  NOUN_ENTRIES,
  VERB_CATEGORIES,
  VERB_ROOTS,
  type CefrLevel,
} from "@helle/corpus";
import {
  HELLE_APP_VERSION,
  LOCALE_BADGE_CODE,
  STRAND_IDS,
  translate,
  type CornelsenVolumeFilter,
  type StrandId,
  type UiLocale,
} from "@helle/i18n";
import type { BerlinCoverageSnapshot } from "@helle/learning-engine";

export interface PlatformInspectorGuide {
  badge: string;
  title: string;
  summary: string;
  cornelsenRef?: string;
  bulletPoints?: readonly string[];
  linkedGrammarModule?: { id: string; label: string };
  linkedUnits?: readonly { id: string; label: string }[];
  sampleLexemes?: readonly { id: string; labelDe: string; gloss: string }[];
}

export function buildWorkspaceToolbarSubtitle(options: {
  activeStrand: StrandId;
  locale: UiLocale;
  activeUnitId: string;
  completedUnitCount: number;
  activeGrammarModuleId: string;
  calibrationCompleted: boolean;
  activeCefrFilter: CefrLevel | "ALL";
  nounsCefrFilter: CefrLevel | "ALL";
  activeCategoryId: string | "ALL";
  cornelsenVolumeFilter: CornelsenVolumeFilter;
  coverage: BerlinCoverageSnapshot;
}): string {
  const {
    activeStrand,
    locale,
    activeUnitId,
    completedUnitCount,
    activeGrammarModuleId,
    calibrationCompleted,
    activeCefrFilter,
    nounsCefrFilter,
    activeCategoryId,
    cornelsenVolumeFilter,
    coverage,
  } = options;

  if (activeStrand === STRAND_IDS.COURSE) {
    const unit = COURSE_UNIT_BY_ID.get(normalizeCourseUnitId(activeUnitId)) ?? COURSE_UNITS[0];
    return translate(locale, "toolbar.sub.course", {
      num: unit?.unitNumber ?? 1,
      total: COURSE_UNITS.length,
      done: completedUnitCount,
    });
  }
  if (activeStrand === STRAND_IDS.GRAMMAR) {
    const mod = GRAMMAR_MODULE_BY_ID.get(activeGrammarModuleId) ?? GRAMMAR_THEORY_MODULES[0];
    return translate(locale, "toolbar.sub.grammar", {
      order: mod?.order ?? 1,
      total: GRAMMAR_THEORY_MODULES.length,
      cefr: mod?.cefr ?? "A1",
    });
  }
  if (activeStrand === STRAND_IDS.PRACTICE) {
    if (!calibrationCompleted) {
      return translate(locale, "toolbar.sub.practiceCalibration");
    }
    return translate(locale, "toolbar.sub.practice", {
      unlocked: coverage.estimatedUnlockedFamilies,
      target: coverage.targetFamilies,
      percent: coverage.spokenCoveragePercent,
    });
  }
  if (activeStrand === STRAND_IDS.BERLIN) {
    const visibleCount = BERLIN_DIALOGUES.filter(
      (d) => activeCefrFilter === "ALL" || d.cefr === activeCefrFilter,
    ).length;
    return translate(locale, "toolbar.sub.berlin", {
      count: visibleCount,
      percent: coverage.spokenCoveragePercent,
    });
  }
  if (activeStrand === STRAND_IDS.FLUENCY) {
    return translate(locale, "toolbar.sub.fluency");
  }
  if (activeStrand === STRAND_IDS.MORPHOLOGY) {
    const cat = VERB_CATEGORIES.find((c) => c.id === activeCategoryId);
    const roots =
      activeCategoryId === "ALL"
        ? VERB_ROOTS
        : VERB_ROOTS.filter((r) => r.categoryId === activeCategoryId);
    const verbCount = roots.reduce((acc, r) => acc + r.derivatives.length, 0);
    return translate(locale, "toolbar.sub.morphology", {
      category: cat
        ? cat.label[locale]
        : translate(locale, "nav.allRoots", { count: VERB_ROOTS.length }),
      roots: roots.length,
      verbs: verbCount,
    });
  }
  if (activeStrand === STRAND_IDS.NOUNS) {
    const nounCount = NOUN_ENTRIES.filter(
      (n) => nounsCefrFilter === "ALL" || n.cefr === nounsCefrFilter,
    ).length;
    const adjCount = ADJECTIVE_ENTRIES.filter(
      (a) => nounsCefrFilter === "ALL" || a.cefr === nounsCefrFilter,
    ).length;
    return translate(locale, "toolbar.sub.nouns", {
      nouns: nounCount,
      adjs: adjCount,
      level: nounsCefrFilter === "ALL" ? translate(locale, "filter.allLevels") : nounsCefrFilter,
    });
  }
  if (activeStrand === STRAND_IDS.CASES) {
    return translate(locale, "toolbar.sub.cases");
  }
  if (activeStrand === STRAND_IDS.CORNELSEN) {
    if (cornelsenVolumeFilter === "ALL") {
      return translate(locale, "toolbar.sub.cornelsen");
    }
    const volCount = CORNELSEN_TOPICS.filter((t) => t.volume === cornelsenVolumeFilter).length;
    return translate(locale, "toolbar.sub.cornelsenFiltered", {
      vol: cornelsenVolumeFilter,
      count: volCount,
    });
  }
  return translate(locale, "toolbar.sub.settings", {
    version: HELLE_APP_VERSION,
    profile: LOCALE_BADGE_CODE[locale],
  });
}

export function buildInspectorContextGuide(options: {
  activeStrand: StrandId;
  locale: UiLocale;
  activeGrammarModuleId: string;
  calibrationCompleted: boolean;
  focusedCornelsenTopicId: string;
}): PlatformInspectorGuide | null {
  const {
    activeStrand,
    locale,
    activeGrammarModuleId,
    calibrationCompleted,
    focusedCornelsenTopicId,
  } = options;

  if (activeStrand === STRAND_IDS.GRAMMAR) {
    const mod = GRAMMAR_MODULE_BY_ID.get(activeGrammarModuleId) ?? GRAMMAR_THEORY_MODULES[0];
    if (!mod) return null;
    const linkedUnits = COURSE_UNITS.filter((u) => u.grammarModuleId === mod.id).map((u) => ({
      id: u.id,
      label: `U${u.unitNumber} · ${u.title[locale]}`,
    }));
    const sampleVerbs = ALL_DERIVED_VERBS.filter((v) =>
      mod.linkedCornelsenTopicIds.includes(v.cornelsenTopicId),
    )
      .slice(0, 4)
      .map((v) => ({
        id: v.id,
        labelDe: v.syllables,
        gloss: v.natural[locale],
      }));
    return {
      badge: translate(locale, "inspector.context.grammarBadge", { order: mod.order }),
      title: mod.title[locale],
      summary: mod.nativeLensComparison.germanIntuition[locale],
      cornelsenRef: mod.cornelsenRef,
      bulletPoints: mod.keyTakeaways.map((k) => k[locale]),
      linkedUnits,
      sampleLexemes: sampleVerbs,
    };
  }
  if (activeStrand === STRAND_IDS.PRACTICE) {
    return {
      badge: calibrationCompleted ? "FSRS v5" : "SUBTLEX-DE",
      title: translate(
        locale,
        calibrationCompleted
          ? "inspector.context.practiceActiveTitle"
          : "inspector.context.practiceCalTitle",
      ),
      summary: translate(
        locale,
        calibrationCompleted
          ? "inspector.context.practiceActiveBody"
          : "inspector.context.practiceCalBody",
      ),
    };
  }
  if (activeStrand === STRAND_IDS.FLUENCY) {
    return {
      badge: "100 %",
      title: translate(locale, "inspector.context.fluencyTitle"),
      summary: translate(locale, "inspector.context.fluencyBody"),
    };
  }
  if (activeStrand === STRAND_IDS.CASES) {
    const caseSampleVerbs = ["lex_v_einstellen_01", "lex_v_ablegen_01", "lex_v_einziehen_01"]
      .map((id) => DERIVED_VERB_BY_ID.get(id))
      .filter((v): v is NonNullable<typeof v> => v !== undefined)
      .map((v) => ({
        id: v.id,
        labelDe: v.syllables,
        gloss: v.natural[locale],
      }));
    return {
      badge: "Wo / Wohin",
      title: translate(locale, "inspector.context.casesTitle"),
      summary: translate(locale, "inspector.context.casesBody"),
      sampleLexemes: caseSampleVerbs,
    };
  }
  if (activeStrand === STRAND_IDS.CORNELSEN) {
    const topic = CORNELSEN_TOPIC_BY_ID.get(focusedCornelsenTopicId) ?? CORNELSEN_TOPICS[0];
    if (!topic) return null;
    const linkedGrammar = GRAMMAR_THEORY_MODULES.find((m) =>
      m.linkedCornelsenTopicIds.includes(topic.id),
    );
    const linkedUnits = linkedGrammar
      ? COURSE_UNITS.filter((u) => u.grammarModuleId === linkedGrammar.id).map((u) => ({
          id: u.id,
          label: `U${u.unitNumber} · ${u.title[locale]}`,
        }))
      : [];
    return {
      badge: translate(locale, "inspector.context.cornelsenBadge"),
      title: topic.shortTitle[locale],
      summary: linkedGrammar
        ? linkedGrammar.nativeLensComparison.germanIntuition[locale]
        : topic.label[locale],
      cornelsenRef: `${topic.volume} · ${topic.chapterCode}`,
      ...(linkedGrammar
        ? {
            linkedGrammarModule: {
              id: linkedGrammar.id,
              label: translate(locale, "cornelsen.openGrammar", {
                title: linkedGrammar.title[locale],
              }),
            },
          }
        : {}),
      linkedUnits,
    };
  }
  return null;
}
