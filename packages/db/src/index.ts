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
import type { ConfusionEdge, FsrsCardRecord } from "@helle/learning-engine";

export * from "./schema";

export const HELLE_STORAGE_KEY = HELLE_DEFAULTS.app.legacyLocalStorageKey;
const SAVE_DEBOUNCE_MS = HELLE_DEFAULTS.app.saveDebounceMs;

export const SETTINGS_LIMITS = {
  GLASS_OPACITY_MIN: HELLE_DEFAULTS.settingsLimits.glassOpacityMin,
  GLASS_OPACITY_MAX: HELLE_DEFAULTS.settingsLimits.glassOpacityMax,
  GLASS_OPACITY_DEFAULT: HELLE_DEFAULTS.settingsLimits.glassOpacityDefault,
  GERMAN_FONT_MIN_PX: HELLE_DEFAULTS.settingsLimits.targetFontMinPx,
  GERMAN_FONT_MAX_PX: HELLE_DEFAULTS.settingsLimits.targetFontMaxPx,
  GERMAN_FONT_DEFAULT_PX: HELLE_DEFAULTS.settingsLimits.targetFontDefaultPx,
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

export interface LearnerSettings {
  uiLocale: UiLocale;
  theme: "paper-light" | "slate-dark";
  glassOpacityPercent: number;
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
  schemaVersion: 1;
  settings: LearnerSettings;
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
}

export interface PersistenceDriver {
  load(): HelleDatabaseSnapshot | null;
  save(snapshot: HelleDatabaseSnapshot): void;
  flush(): void;
  flushAndSerialize(): string | null;
}

export const DEFAULT_SETTINGS: LearnerSettings = {
  uiLocale: "fr",
  theme: "paper-light",
  glassOpacityPercent: SETTINGS_LIMITS.GLASS_OPACITY_DEFAULT,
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

const FsrsCardRecordSchema = z.object({
  lexemeId: z.string().min(1),
  dueIso: z.string().min(1),
  stability: z.number(),
  difficulty: z.number(),
  elapsedDays: z.number(),
  scheduledDays: z.number(),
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

const PartialSettingsSchema = z.object({
  uiLocale: z.enum(["fr", "en"]).optional(),
  theme: z.enum(["paper-light", "slate-dark"]).optional(),
  glassOpacityPercent: z
    .number()
    .min(SETTINGS_LIMITS.GLASS_OPACITY_MIN)
    .max(SETTINGS_LIMITS.GLASS_OPACITY_MAX)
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
  schemaVersion: z.literal(1),
  settings: PartialSettingsSchema.optional(),
  cards: z.record(z.string(), FsrsCardRecordSchema).optional(),
  confusions: z.array(ConfusionEdgeSchema).optional(),
});

export function createDefaultSnapshot(): HelleDatabaseSnapshot {
  return {
    schemaVersion: 1,
    settings: {
      ...DEFAULT_SETTINGS,
      completedUnitIds: [...DEFAULT_SETTINGS.completedUnitIds],
      unitExerciseProgress: {},
    },
    cards: {},
    confusions: [],
  };
}

export function parseValidatedSnapshot(rawJson: string): HelleDatabaseSnapshot | null {
  try {
    const parsed = RawSnapshotSchema.safeParse(JSON.parse(rawJson));
    if (!parsed.success) return null;
    const rawSettings = parsed.data.settings ?? {};
    const parsedStrand =
      rawSettings.activeStrand && RESUMABLE_STRAND_SET.has(rawSettings.activeStrand)
        ? (rawSettings.activeStrand as StrandId)
        : DEFAULT_SETTINGS.activeStrand;
    const parsedRootId =
      rawSettings.activeRootId && VERB_ROOT_BY_ID.has(rawSettings.activeRootId)
        ? rawSettings.activeRootId
        : DEFAULT_SETTINGS.activeRootId;
    const cleanedExerciseProgress: Record<string, number[]> = {};
    for (const [exId, indices] of Object.entries(rawSettings.unitExerciseProgress ?? {})) {
      cleanedExerciseProgress[exId] = [...indices];
    }

    const cleanedSettings: LearnerSettings = {
      uiLocale: rawSettings.uiLocale ?? DEFAULT_SETTINGS.uiLocale,
      theme: rawSettings.theme ?? DEFAULT_SETTINGS.theme,
      glassOpacityPercent: rawSettings.glassOpacityPercent ?? DEFAULT_SETTINGS.glassOpacityPercent,
      germanFontFloorPx: rawSettings.germanFontFloorPx ?? DEFAULT_SETTINGS.germanFontFloorPx,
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
    const cleanedCards: Record<string, FsrsCardRecord> = {};
    for (const [k, v] of Object.entries(parsed.data.cards ?? {})) {
      cleanedCards[k] = {
        lexemeId: v.lexemeId,
        dueIso: v.dueIso,
        stability: v.stability,
        difficulty: v.difficulty,
        elapsedDays: v.elapsedDays,
        scheduledDays: v.scheduledDays,
        reps: v.reps,
        lapses: v.lapses,
        state: v.state,
        ...(v.lastReviewIso ? { lastReviewIso: v.lastReviewIso } : {}),
        averageLatencyMs: v.averageLatencyMs,
      };
    }
    return {
      schemaVersion: 1,
      settings: cleanedSettings,
      cards: cleanedCards,
      confusions: parsed.data.confusions ?? [],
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
      const raw = host.helleNativeSnapshot ?? host.localStorage?.getItem(storageKey);
      if (!raw) return null;
      const validated = parseValidatedSnapshot(raw);
      if (validated) {
        lastFlushedSerialized = raw;
      }
      return validated;
    },
    save(snapshot: HelleDatabaseSnapshot): void {
      pendingSerialized = JSON.stringify(snapshot);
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
    const stabTag = (snapshot.cards[n.id]?.stability ?? 0) >= 7 ? "helle::known" : "helle::study";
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
