import { z } from "zod";
import {
  ADJECTIVE_ENTRIES,
  ALL_DERIVED_VERBS,
  CefrLevelSchema,
  DEFAULT_CORPUS_SELECTION,
  NOUN_ENTRIES,
  VERB_ROOT_BY_ID,
  type CefrLevel,
} from "@helle/corpus";
import {
  AI_PROVIDER_CODES,
  HELLE_DEFAULTS,
  MORPHOLOGY_VIEWS,
  normalizeAiProviderCode,
  STRAND_IDS,
  type AiProviderCode,
  type MorphologyViewId,
  type StrandId,
  type UiLocale,
} from "@helle/i18n";
import {
  isValidTargetLanguageCode,
  TARGET_LANGUAGE_CODES,
  TARGET_LANGUAGE_ORDER,
  type TargetLanguageCode,
} from "@helle/language-core";
import type { ConfusionEdge, FsrsCardRecord } from "@helle/learning-engine";

export * from "./schema";

export const HELLE_STORAGE_KEY = HELLE_DEFAULTS.app.localStorageKey;
export const HELLE_LEGACY_STORAGE_KEY = HELLE_DEFAULTS.app.legacyLocalStorageKey;
const SAVE_DEBOUNCE_MS = HELLE_DEFAULTS.app.saveDebounceMs;

export const SETTINGS_LIMITS = {
  GLASS_OPACITY_MIN: HELLE_DEFAULTS.settingsLimits.glassOpacityMin,
  GLASS_OPACITY_MAX: HELLE_DEFAULTS.settingsLimits.glassOpacityMax,
  GLASS_OPACITY_DEFAULT: HELLE_DEFAULTS.settingsLimits.glassOpacityDefault,
  GERMAN_FONT_MIN_PX: HELLE_DEFAULTS.settingsLimits.targetFontMinPx,
  GERMAN_FONT_MAX_PX: HELLE_DEFAULTS.settingsLimits.targetFontMaxPx,
  GERMAN_FONT_DEFAULT_PX: HELLE_DEFAULTS.settingsLimits.targetFontDefaultPx,
  TARGET_FONT_MIN_PX: HELLE_DEFAULTS.settingsLimits.targetFontMinPx,
  TARGET_FONT_MAX_PX: HELLE_DEFAULTS.settingsLimits.targetFontMaxPx,
  TARGET_FONT_DEFAULT_PX: HELLE_DEFAULTS.settingsLimits.targetFontDefaultPx,
  SIDEBAR_WIDTH_MIN_PX: HELLE_DEFAULTS.settingsLimits.sidebarWidthMinPx,
  SIDEBAR_WIDTH_MAX_PX: HELLE_DEFAULTS.settingsLimits.sidebarWidthMaxPx,
  SIDEBAR_WIDTH_DEFAULT_PX: HELLE_DEFAULTS.settingsLimits.sidebarWidthDefaultPx,
  INSPECTOR_WIDTH_MIN_PX: HELLE_DEFAULTS.settingsLimits.inspectorWidthMinPx,
  INSPECTOR_WIDTH_MAX_PX: HELLE_DEFAULTS.settingsLimits.inspectorWidthMaxPx,
  INSPECTOR_WIDTH_DEFAULT_PX: HELLE_DEFAULTS.settingsLimits.inspectorWidthDefaultPx,
} as const;

export type AiProviderMode = AiProviderCode;
export type UnitLessonStepId = "step1" | "step2" | "step3" | "step4";

const RESUMABLE_STRAND_SET: ReadonlySet<string> = new Set([
  STRAND_IDS.COURSE,
  STRAND_IDS.GRAMMAR,
  STRAND_IDS.PRACTICE,
  STRAND_IDS.BERLIN,
  STRAND_IDS.FLUENCY,
  STRAND_IDS.MORPHOLOGY,
  STRAND_IDS.NOUNS,
  STRAND_IDS.CASES,
  STRAND_IDS.CORNELSEN,
]);

export interface LanguageLearnerProfile {
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
  calibrationCompleted: boolean;
  completedUnitIds: string[];
  activeUnitId: string;
  activeUnitStep: UnitLessonStepId;
  unitExerciseProgress: Record<string, number[]>;
  activeGrammarModuleId: string;
  activeRootId: string;
}

export interface LearnerSettings {
  uiLocale: UiLocale;
  activeTargetLanguage: TargetLanguageCode;
  theme: "paper-light" | "slate-dark";
  glassOpacityPercent: number;
  targetFontFloorPx: number;
  germanFontFloorPx: number;
  showSyllableDots: boolean;
  showVowelLength: boolean;
  audioSpeed: 0.8 | 1.0;
  activeCefrFilter: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  calibrationCompleted: boolean;
  aiMode: AiProviderMode;
  activeStrand: StrandId;
  activeMorphView: MorphologyViewId;
  activeRootId: string;
  activeUnitId: string;
  activeUnitStep: UnitLessonStepId;
  unitExerciseProgress: Record<string, number[]>;
  activeGrammarModuleId: string;
  completedUnitIds: string[];
  zeroTranslationMode: boolean;
  autoCheckUpdates: boolean;
  dismissedUpdateVersion: string;
  sidebarOpen: boolean;
  inspectorOpen: boolean;
  sidebarWidthPx: number;
  inspectorWidthPx: number;
}

export interface HelleDatabaseSnapshot {
  schemaVersion: 2;
  settings: LearnerSettings;
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
  languageProfiles: Record<TargetLanguageCode, LanguageLearnerProfile>;
}

export interface PersistenceDriver {
  load(): HelleDatabaseSnapshot | null;
  save(snapshot: HelleDatabaseSnapshot): void;
  flush(): void;
  flushAndSerialize(): string | null;
}

export const DEFAULT_SETTINGS: LearnerSettings = {
  uiLocale: "fr",
  activeTargetLanguage: TARGET_LANGUAGE_CODES.GERMAN,
  theme: "paper-light",
  glassOpacityPercent: SETTINGS_LIMITS.GLASS_OPACITY_DEFAULT,
  targetFontFloorPx: SETTINGS_LIMITS.TARGET_FONT_DEFAULT_PX,
  germanFontFloorPx: SETTINGS_LIMITS.GERMAN_FONT_DEFAULT_PX,
  showSyllableDots: true,
  showVowelLength: false,
  audioSpeed: 1.0,
  activeCefrFilter: "ALL",
  activeCornelsenTopicId: "ALL",
  calibrationCompleted: false,
  aiMode: AI_PROVIDER_CODES.OFFLINE_COMPOSER,
  activeStrand: STRAND_IDS.COURSE,
  activeMorphView: MORPHOLOGY_VIEWS.TREE,
  activeRootId: DEFAULT_CORPUS_SELECTION.ROOT_ID,
  activeUnitId: "unit_01_sounds_greetings",
  activeUnitStep: "step1",
  unitExerciseProgress: {},
  activeGrammarModuleId: "mod_msl_sounds",
  completedUnitIds: [],
  zeroTranslationMode: true,
  autoCheckUpdates: true,
  dismissedUpdateVersion: "",
  sidebarOpen: true,
  inspectorOpen: true,
  sidebarWidthPx: SETTINGS_LIMITS.SIDEBAR_WIDTH_DEFAULT_PX,
  inspectorWidthPx: SETTINGS_LIMITS.INSPECTOR_WIDTH_DEFAULT_PX,
};

export function createEmptyLanguageProfile(): LanguageLearnerProfile {
  return {
    cards: {},
    confusions: [],
    calibrationCompleted: false,
    completedUnitIds: [],
    activeUnitId: DEFAULT_SETTINGS.activeUnitId,
    activeUnitStep: DEFAULT_SETTINGS.activeUnitStep,
    unitExerciseProgress: {},
    activeGrammarModuleId: DEFAULT_SETTINGS.activeGrammarModuleId,
    activeRootId: DEFAULT_SETTINGS.activeRootId,
  };
}

function createDefaultLanguageProfiles(): Record<TargetLanguageCode, LanguageLearnerProfile> {
  return {
    de: createEmptyLanguageProfile(),
    fr: createEmptyLanguageProfile(),
    ar: createEmptyLanguageProfile(),
  };
}

const FsrsCardRecordSchema = z.object({
  lexemeId: z.string().min(1),
  dueIso: z.string().min(1),
  stability: z.number(),
  difficulty: z.number(),
  elapsedDays: z.number(),
  scheduledDays: z.number(),
  learningSteps: z.number().optional(),
  reps: z.number(),
  lapses: z.number(),
  state: z.number(),
  lastReviewIso: z.string().optional(),
  averageLatencyMs: z.number(),
});

const ConfusionEdgeSchema = z.object({
  pairKey: z.string().min(1),
  leftId: z.string().min(1),
  rightId: z.string().min(1),
  category: z.enum(["PREFIX", "CASE_PIN", "STRESS_SHIFT", "ROOT_SIMILARITY"]),
  occurrences: z.number(),
  lastSeenIso: z.string().min(1),
});

const LanguageLearnerProfileSchema = z.object({
  cards: z.record(z.string(), FsrsCardRecordSchema).optional(),
  confusions: z.array(ConfusionEdgeSchema).optional(),
  calibrationCompleted: z.boolean().optional(),
  completedUnitIds: z.array(z.string()).optional(),
  activeUnitId: z.string().min(1).optional(),
  activeUnitStep: z.enum(["step1", "step2", "step3", "step4"]).optional(),
  unitExerciseProgress: z.record(z.string(), z.array(z.number().int().min(0))).optional(),
  activeGrammarModuleId: z.string().min(1).optional(),
  activeRootId: z.string().min(1).optional(),
});

const PartialSettingsSchema = z.object({
  uiLocale: z.enum(["fr", "en"]).optional(),
  activeTargetLanguage: z.string().optional(),
  theme: z.enum(["paper-light", "slate-dark"]).optional(),
  glassOpacityPercent: z
    .number()
    .min(SETTINGS_LIMITS.GLASS_OPACITY_MIN)
    .max(SETTINGS_LIMITS.GLASS_OPACITY_MAX)
    .optional(),
  targetFontFloorPx: z
    .number()
    .min(SETTINGS_LIMITS.TARGET_FONT_MIN_PX)
    .max(SETTINGS_LIMITS.TARGET_FONT_MAX_PX)
    .optional(),
  germanFontFloorPx: z
    .number()
    .min(SETTINGS_LIMITS.GERMAN_FONT_MIN_PX)
    .max(SETTINGS_LIMITS.GERMAN_FONT_MAX_PX)
    .optional(),
  showSyllableDots: z.boolean().optional(),
  showVowelLength: z.boolean().optional(),
  audioSpeed: z.union([z.literal(0.8), z.literal(1.0)]).optional(),
  activeCefrFilter: z.union([CefrLevelSchema, z.literal("ALL")]).optional(),
  activeCornelsenTopicId: z.string().optional(),
  calibrationCompleted: z.boolean().optional(),
  aiMode: z.string().optional(),
  activeStrand: z.string().min(1).optional(),
  activeMorphView: z.enum([MORPHOLOGY_VIEWS.TREE, MORPHOLOGY_VIEWS.MATRIX]).optional(),
  activeRootId: z.string().min(1).optional(),
  activeUnitId: z.string().min(1).optional(),
  activeUnitStep: z.enum(["step1", "step2", "step3", "step4"]).optional(),
  unitExerciseProgress: z.record(z.string(), z.array(z.number().int().min(0))).optional(),
  activeGrammarModuleId: z.string().min(1).optional(),
  completedUnitIds: z.array(z.string()).optional(),
  zeroTranslationMode: z.boolean().optional(),
  autoCheckUpdates: z.boolean().optional(),
  dismissedUpdateVersion: z.string().optional(),
  sidebarOpen: z.boolean().optional(),
  inspectorOpen: z.boolean().optional(),
  sidebarWidthPx: z
    .number()
    .min(SETTINGS_LIMITS.SIDEBAR_WIDTH_MIN_PX)
    .max(SETTINGS_LIMITS.SIDEBAR_WIDTH_MAX_PX)
    .optional(),
  inspectorWidthPx: z
    .number()
    .min(SETTINGS_LIMITS.INSPECTOR_WIDTH_MIN_PX)
    .max(SETTINGS_LIMITS.INSPECTOR_WIDTH_MAX_PX)
    .optional(),
});

const RawSnapshotSchema = z.object({
  schemaVersion: z.union([z.literal(1), z.literal(2)]),
  settings: PartialSettingsSchema.optional(),
  cards: z.record(z.string(), FsrsCardRecordSchema).optional(),
  confusions: z.array(ConfusionEdgeSchema).optional(),
  languageProfiles: z.record(z.string(), LanguageLearnerProfileSchema).optional(),
});

export function createDefaultSnapshot(): HelleDatabaseSnapshot {
  return {
    schemaVersion: 2,
    settings: {
      ...DEFAULT_SETTINGS,
      completedUnitIds: [...DEFAULT_SETTINGS.completedUnitIds],
      unitExerciseProgress: {},
    },
    cards: {},
    confusions: [],
    languageProfiles: createDefaultLanguageProfiles(),
  };
}

function cleanCardsMap(
  rawCards: Record<string, z.infer<typeof FsrsCardRecordSchema>> | undefined,
): Record<string, FsrsCardRecord> {
  const out: Record<string, FsrsCardRecord> = {};
  for (const [k, v] of Object.entries(rawCards ?? {})) {
    out[k] = {
      lexemeId: v.lexemeId,
      dueIso: v.dueIso,
      stability: v.stability,
      difficulty: v.difficulty,
      elapsedDays: v.elapsedDays,
      scheduledDays: v.scheduledDays,
      ...(v.learningSteps !== undefined ? { learningSteps: v.learningSteps } : {}),
      reps: v.reps,
      lapses: v.lapses,
      state: v.state,
      ...(v.lastReviewIso ? { lastReviewIso: v.lastReviewIso } : {}),
      averageLatencyMs: v.averageLatencyMs,
    };
  }
  return out;
}

function cloneExerciseProgress(
  raw: Record<string, number[]> | undefined,
): Record<string, number[]> {
  const out: Record<string, number[]> = {};
  for (const [exId, indices] of Object.entries(raw ?? {})) {
    out[exId] = [...indices];
  }
  return out;
}

/**
 * Synchronizes the top-level working `cards` / `confusions` / unit fields into
 * `languageProfiles[activeTargetLanguage]` and switches cleanly when `nextLanguage` differs.
 */
export function switchSnapshotTargetLanguage(
  snapshot: HelleDatabaseSnapshot,
  nextLanguage: TargetLanguageCode,
): HelleDatabaseSnapshot {
  const currentLang = snapshot.settings.activeTargetLanguage;
  const savedCurrentProfile: LanguageLearnerProfile = {
    cards: cleanCardsMap(snapshot.cards),
    confusions: [...snapshot.confusions],
    calibrationCompleted: snapshot.settings.calibrationCompleted,
    completedUnitIds: [...snapshot.settings.completedUnitIds],
    activeUnitId: snapshot.settings.activeUnitId,
    activeUnitStep: snapshot.settings.activeUnitStep,
    unitExerciseProgress: cloneExerciseProgress(snapshot.settings.unitExerciseProgress),
    activeGrammarModuleId: snapshot.settings.activeGrammarModuleId,
    activeRootId: snapshot.settings.activeRootId,
  };

  const nextProfiles: Record<TargetLanguageCode, LanguageLearnerProfile> = {
    ...snapshot.languageProfiles,
    [currentLang]: savedCurrentProfile,
  };

  if (nextLanguage === currentLang) {
    return {
      ...snapshot,
      languageProfiles: nextProfiles,
    };
  }

  const targetProfile = nextProfiles[nextLanguage] ?? createEmptyLanguageProfile();
  return {
    schemaVersion: 2,
    settings: {
      ...snapshot.settings,
      activeTargetLanguage: nextLanguage,
      calibrationCompleted: targetProfile.calibrationCompleted,
      completedUnitIds: [...targetProfile.completedUnitIds],
      activeUnitId: targetProfile.activeUnitId,
      activeUnitStep: targetProfile.activeUnitStep,
      unitExerciseProgress: cloneExerciseProgress(targetProfile.unitExerciseProgress),
      activeGrammarModuleId: targetProfile.activeGrammarModuleId,
      activeRootId: targetProfile.activeRootId,
    },
    cards: cleanCardsMap(targetProfile.cards),
    confusions: [...targetProfile.confusions],
    languageProfiles: nextProfiles,
  };
}

export function parseValidatedSnapshot(rawJson: string): HelleDatabaseSnapshot | null {
  try {
    const parsed = RawSnapshotSchema.safeParse(JSON.parse(rawJson));
    if (!parsed.success) return null;
    const rawSettings = parsed.data.settings ?? {};
    const activeTargetLanguage: TargetLanguageCode = isValidTargetLanguageCode(
      rawSettings.activeTargetLanguage,
    )
      ? rawSettings.activeTargetLanguage
      : TARGET_LANGUAGE_CODES.GERMAN;

    const parsedStrand =
      rawSettings.activeStrand && RESUMABLE_STRAND_SET.has(rawSettings.activeStrand)
        ? (rawSettings.activeStrand as StrandId)
        : DEFAULT_SETTINGS.activeStrand;
    const parsedRootId =
      rawSettings.activeRootId && VERB_ROOT_BY_ID.has(rawSettings.activeRootId)
        ? rawSettings.activeRootId
        : DEFAULT_SETTINGS.activeRootId;
    const resolvedFontFloor =
      rawSettings.targetFontFloorPx ??
      rawSettings.germanFontFloorPx ??
      DEFAULT_SETTINGS.targetFontFloorPx;

    const cleanedExerciseProgress = cloneExerciseProgress(rawSettings.unitExerciseProgress);

    const cleanedSettings: LearnerSettings = {
      uiLocale: rawSettings.uiLocale ?? DEFAULT_SETTINGS.uiLocale,
      activeTargetLanguage,
      theme: rawSettings.theme ?? DEFAULT_SETTINGS.theme,
      glassOpacityPercent: rawSettings.glassOpacityPercent ?? DEFAULT_SETTINGS.glassOpacityPercent,
      targetFontFloorPx: resolvedFontFloor,
      germanFontFloorPx: resolvedFontFloor,
      showSyllableDots: rawSettings.showSyllableDots ?? DEFAULT_SETTINGS.showSyllableDots,
      showVowelLength: rawSettings.showVowelLength ?? DEFAULT_SETTINGS.showVowelLength,
      audioSpeed: rawSettings.audioSpeed ?? DEFAULT_SETTINGS.audioSpeed,
      activeCefrFilter: rawSettings.activeCefrFilter ?? DEFAULT_SETTINGS.activeCefrFilter,
      activeCornelsenTopicId:
        rawSettings.activeCornelsenTopicId ?? DEFAULT_SETTINGS.activeCornelsenTopicId,
      calibrationCompleted:
        rawSettings.calibrationCompleted ?? DEFAULT_SETTINGS.calibrationCompleted,
      aiMode: normalizeAiProviderCode(rawSettings.aiMode),
      activeStrand: parsedStrand,
      activeMorphView: rawSettings.activeMorphView ?? DEFAULT_SETTINGS.activeMorphView,
      activeRootId: parsedRootId,
      activeUnitId: rawSettings.activeUnitId ?? DEFAULT_SETTINGS.activeUnitId,
      activeUnitStep: rawSettings.activeUnitStep ?? DEFAULT_SETTINGS.activeUnitStep,
      unitExerciseProgress: cleanedExerciseProgress,
      activeGrammarModuleId:
        rawSettings.activeGrammarModuleId ?? DEFAULT_SETTINGS.activeGrammarModuleId,
      completedUnitIds: rawSettings.completedUnitIds ?? DEFAULT_SETTINGS.completedUnitIds,
      zeroTranslationMode: rawSettings.zeroTranslationMode ?? DEFAULT_SETTINGS.zeroTranslationMode,
      autoCheckUpdates: rawSettings.autoCheckUpdates ?? DEFAULT_SETTINGS.autoCheckUpdates,
      dismissedUpdateVersion:
        rawSettings.dismissedUpdateVersion ?? DEFAULT_SETTINGS.dismissedUpdateVersion,
      sidebarOpen: rawSettings.sidebarOpen ?? DEFAULT_SETTINGS.sidebarOpen,
      inspectorOpen: rawSettings.inspectorOpen ?? DEFAULT_SETTINGS.inspectorOpen,
      sidebarWidthPx: Math.round(rawSettings.sidebarWidthPx ?? DEFAULT_SETTINGS.sidebarWidthPx),
      inspectorWidthPx: Math.round(
        rawSettings.inspectorWidthPx ?? DEFAULT_SETTINGS.inspectorWidthPx,
      ),
    };

    const topCards = cleanCardsMap(parsed.data.cards);
    const topConfusions = parsed.data.confusions ?? [];
    const profiles = createDefaultLanguageProfiles();

    for (const lang of TARGET_LANGUAGE_ORDER) {
      const rawProf = parsed.data.languageProfiles?.[lang];
      if (rawProf) {
        profiles[lang] = {
          cards: cleanCardsMap(rawProf.cards),
          confusions: rawProf.confusions ?? [],
          calibrationCompleted: rawProf.calibrationCompleted ?? false,
          completedUnitIds: rawProf.completedUnitIds ?? [],
          activeUnitId: rawProf.activeUnitId ?? DEFAULT_SETTINGS.activeUnitId,
          activeUnitStep: rawProf.activeUnitStep ?? DEFAULT_SETTINGS.activeUnitStep,
          unitExerciseProgress: cloneExerciseProgress(rawProf.unitExerciseProgress),
          activeGrammarModuleId:
            rawProf.activeGrammarModuleId ?? DEFAULT_SETTINGS.activeGrammarModuleId,
          activeRootId:
            rawProf.activeRootId && VERB_ROOT_BY_ID.has(rawProf.activeRootId)
              ? rawProf.activeRootId
              : DEFAULT_SETTINGS.activeRootId,
        };
      }
    }

    // Ensure the active language profile reflects the latest top-level working snapshot (including v1 -> v2 migration)
    profiles[activeTargetLanguage] = {
      cards: topCards,
      confusions: [...topConfusions],
      calibrationCompleted: cleanedSettings.calibrationCompleted,
      completedUnitIds: [...cleanedSettings.completedUnitIds],
      activeUnitId: cleanedSettings.activeUnitId,
      activeUnitStep: cleanedSettings.activeUnitStep,
      unitExerciseProgress: cloneExerciseProgress(cleanedSettings.unitExerciseProgress),
      activeGrammarModuleId: cleanedSettings.activeGrammarModuleId,
      activeRootId: cleanedSettings.activeRootId,
    };

    return {
      schemaVersion: 2,
      settings: cleanedSettings,
      cards: topCards,
      confusions: topConfusions,
      languageProfiles: profiles,
    };
  } catch {
    return null;
  }
}

interface HostPersistenceGlobals {
  helleNativeSnapshot?: string;
  __helleFlushPersistence?: () => string | null;
  localStorage?: Storage;
  webkit?: {
    messageHandlers?: {
      helleBridge?: {
        postMessage: (msg: unknown) => void;
      };
    };
  };
  __TAURI_INTERNALS__?: {
    invoke: (cmd: string, args?: Record<string, unknown>) => Promise<unknown>;
  };
}

export function createBrowserOrNativeDriver(storageKey = HELLE_STORAGE_KEY): PersistenceDriver {
  let pendingSerialized: string | null = null;
  let lastFlushedSerialized: string | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  function writeNow(serialized: string): void {
    lastFlushedSerialized = serialized;
    try {
      const win = globalThis as unknown as HostPersistenceGlobals;
      win.localStorage?.setItem(storageKey, serialized);
      win.webkit?.messageHandlers?.helleBridge?.postMessage({
        command: "persistSnapshot",
        payload: { payloadJson: serialized },
      });
      if (win.__TAURI_INTERNALS__) {
        void win.__TAURI_INTERNALS__.invoke("helle_ipc", {
          command: "persistSnapshot",
          payload: { payloadJson: serialized },
        });
      }
    } catch {
      // Ignore quota errors in restricted sandboxes
    }
  }

  function flushAndSerialize(): string | null {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (pendingSerialized !== null) {
      const toWrite = pendingSerialized;
      pendingSerialized = null;
      writeNow(toWrite);
      return toWrite;
    }
    return lastFlushedSerialized;
  }

  const win = globalThis as unknown as HostPersistenceGlobals;
  win.__helleFlushPersistence = flushAndSerialize;

  return {
    load(): HelleDatabaseSnapshot | null {
      const host = globalThis as unknown as HostPersistenceGlobals;
      const raw =
        host.helleNativeSnapshot ??
        host.localStorage?.getItem(storageKey) ??
        (storageKey === HELLE_STORAGE_KEY
          ? host.localStorage?.getItem(HELLE_LEGACY_STORAGE_KEY)
          : null);
      if (!raw) return null;
      const validated = parseValidatedSnapshot(raw);
      if (validated) {
        lastFlushedSerialized = raw;
      }
      return validated;
    },
    save(snapshot: HelleDatabaseSnapshot): void {
      const synced = switchSnapshotTargetLanguage(snapshot, snapshot.settings.activeTargetLanguage);
      pendingSerialized = JSON.stringify(synced);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (pendingSerialized !== null) {
          const toWrite = pendingSerialized;
          pendingSerialized = null;
          writeNow(toWrite);
        }
        timer = null;
      }, SAVE_DEBOUNCE_MS);
    },
    flush(): void {
      flushAndSerialize();
    },
    flushAndSerialize,
  };
}

export function exportCorpusAndProgressToCsv(snapshot: HelleDatabaseSnapshot): string {
  const header = [
    "LexemeId",
    "Type",
    "German",
    "Syllables",
    "CEFR",
    "MeaningFR",
    "MeaningEN",
    "StabilityDays",
    "Reps",
  ].join(",");

  const rows: string[] = [header];
  const esc = (s: string): string => `"${s.replaceAll('"', '""')}"`;

  for (const d of ALL_DERIVED_VERBS) {
    const card = snapshot.cards[d.id];
    rows.push(
      [
        esc(d.id),
        esc(`Verb (${d.separability})`),
        esc(d.verb),
        esc(d.syllables),
        esc(d.cefr),
        esc(d.natural.fr),
        esc(d.natural.en),
        String(card?.stability ?? 0),
        String(card?.reps ?? 0),
      ].join(","),
    );
  }

  for (const n of NOUN_ENTRIES) {
    const card = snapshot.cards[n.id];
    rows.push(
      [
        esc(n.id),
        esc("Noun"),
        esc(`${n.article} ${n.noun}`),
        esc(n.syllables),
        esc(n.cefr),
        esc(n.meaning.fr),
        esc(n.meaning.en),
        String(card?.stability ?? 0),
        String(card?.reps ?? 0),
      ].join(","),
    );
  }

  for (const a of ADJECTIVE_ENTRIES) {
    const card = snapshot.cards[a.id];
    rows.push(
      [
        esc(a.id),
        esc("Adjective"),
        esc(a.lemma),
        esc(a.syllables),
        esc(a.cefr),
        esc(a.meaning.fr),
        esc(a.meaning.en),
        String(card?.stability ?? 0),
        String(card?.reps ?? 0),
      ].join(","),
    );
  }

  return rows.join("\n");
}

export function exportCorpusAndProgressToAnkiTsv(
  snapshot: HelleDatabaseSnapshot,
  locale: UiLocale = "fr",
): string {
  const lines: string[] = ["#separator:tab", "#html:false", "#tags column:4"];
  const clean = (s: string): string => s.replace(/[\t\r\n]+/g, " ").trim();

  for (const d of ALL_DERIVED_VERBS) {
    lines.push(
      [
        clean(`${d.syllables} (${d.auxiliary} ${d.partizipII})`),
        clean(`${d.natural[locale]} | ${d.clauses.hauptsatz.germanPlain}`),
        clean(d.clauses.hauptsatz.natural[locale]),
        `helle::verb::${d.cefr.toLowerCase()}`,
      ].join("\t"),
    );
  }

  for (const n of NOUN_ENTRIES) {
    const stabTag =
      (snapshot.cards[n.id]?.stability ?? 0) >= HELLE_DEFAULTS.fsrs.ankiKnownStabilityThresholdDays
        ? "helle::known"
        : "helle::study";
    lines.push(
      [
        clean(`${n.article} ${n.syllables} (Pl. ${n.plural})`),
        clean(`${n.meaning[locale]} | ${n.berlinExample.de}`),
        clean(n.berlinExample.translation[locale]),
        `helle::noun::${n.cefr.toLowerCase()} ${stabTag}`,
      ].join("\t"),
    );
  }

  return lines.join("\n");
}
