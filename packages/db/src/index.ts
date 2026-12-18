import { z } from "zod";
import {
  ADJECTIVE_ENTRIES,
  ALL_DERIVED_VERBS,
  CefrLevelSchema,
  NOUN_ENTRIES,
  type CefrLevel,
} from "@helle/corpus";
import type { UiLocale } from "@helle/i18n";
import type { ConfusionEdge, FsrsCardRecord } from "@helle/learning-engine";

export * from "./schema";

export const HELLE_STORAGE_KEY = "helle.localdb.v1";
const SAVE_DEBOUNCE_MS = 140;

export const SETTINGS_LIMITS = {
  GLASS_OPACITY_MIN: 45,
  GLASS_OPACITY_MAX: 96,
  GLASS_OPACITY_DEFAULT: 72,
  GERMAN_FONT_MIN_PX: 16,
  GERMAN_FONT_MAX_PX: 22,
  GERMAN_FONT_DEFAULT_PX: 17,
} as const;

export type AiProviderMode = "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN";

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
  activeUnitId: string;
  activeGrammarModuleId: string;
  completedUnitIds: string[];
  zeroTranslationMode: boolean;
  autoCheckUpdates: boolean;
  dismissedUpdateVersion: string;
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
  aiMode: "OFFLINE_COMPOSER",
  activeUnitId: "unit_01_sounds_greetings",
  activeGrammarModuleId: "mod_msl_sounds",
  completedUnitIds: [],
  zeroTranslationMode: true,
  autoCheckUpdates: true,
  dismissedUpdateVersion: "",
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
  aiMode: z.enum(["OFFLINE_COMPOSER", "LOCAL_OLLAMA", "MACOS_KEYCHAIN"]).optional(),
  activeUnitId: z.string().min(1).optional(),
  activeGrammarModuleId: z.string().min(1).optional(),
  completedUnitIds: z.array(z.string()).optional(),
  zeroTranslationMode: z.boolean().optional(),
  autoCheckUpdates: z.boolean().optional(),
  dismissedUpdateVersion: z.string().optional(),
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
    settings: { ...DEFAULT_SETTINGS },
    cards: {},
    confusions: [],
  };
}

export function parseValidatedSnapshot(rawJson: string): HelleDatabaseSnapshot | null {
  try {
    const parsed = RawSnapshotSchema.safeParse(JSON.parse(rawJson));
    if (!parsed.success) return null;
    const rawSettings = parsed.data.settings ?? {};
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
      aiMode: rawSettings.aiMode ?? DEFAULT_SETTINGS.aiMode,
      activeUnitId: rawSettings.activeUnitId ?? DEFAULT_SETTINGS.activeUnitId,
      activeGrammarModuleId:
        rawSettings.activeGrammarModuleId ?? DEFAULT_SETTINGS.activeGrammarModuleId,
      completedUnitIds: rawSettings.completedUnitIds ?? DEFAULT_SETTINGS.completedUnitIds,
      zeroTranslationMode: rawSettings.zeroTranslationMode ?? DEFAULT_SETTINGS.zeroTranslationMode,
      autoCheckUpdates: rawSettings.autoCheckUpdates ?? DEFAULT_SETTINGS.autoCheckUpdates,
      dismissedUpdateVersion:
        rawSettings.dismissedUpdateVersion ?? DEFAULT_SETTINGS.dismissedUpdateVersion,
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

export function createMemoryDriver(initial?: HelleDatabaseSnapshot): PersistenceDriver {
  let state: HelleDatabaseSnapshot | null = initial ?? null;
  return {
    load: () => (state ? structuredClone(state) : null),
    save: (next) => {
      state = structuredClone(next);
    },
    flush: () => undefined,
  };
}

interface HostPersistenceGlobals {
  helleNativeSnapshot?: string;
  localStorage?: Storage;
  webkit?: {
    messageHandlers?: {
      helleBridge?: {
        postMessage: (msg: unknown) => void;
      };
    };
  };
}

export function createBrowserOrNativeDriver(storageKey = HELLE_STORAGE_KEY): PersistenceDriver {
  let pendingSerialized: string | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  function writeNow(serialized: string): void {
    try {
      const win = globalThis as unknown as HostPersistenceGlobals;
      win.localStorage?.setItem(storageKey, serialized);
      win.webkit?.messageHandlers?.helleBridge?.postMessage({
        action: "persistSnapshot",
        payload: serialized,
      });
    } catch {
      // Ignore quota errors in restricted sandboxes
    }
  }

  return {
    load(): HelleDatabaseSnapshot | null {
      const win = globalThis as unknown as HostPersistenceGlobals;
      const raw = win.helleNativeSnapshot ?? win.localStorage?.getItem(storageKey);
      if (!raw) return null;
      return parseValidatedSnapshot(raw);
    },
    save(snapshot: HelleDatabaseSnapshot): void {
      pendingSerialized = JSON.stringify(snapshot);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (pendingSerialized !== null) {
          writeNow(pendingSerialized);
          pendingSerialized = null;
        }
        timer = null;
      }, SAVE_DEBOUNCE_MS);
    },
    flush(): void {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (pendingSerialized !== null) {
        writeNow(pendingSerialized);
        pendingSerialized = null;
      }
    },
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
