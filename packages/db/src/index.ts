import { NOUN_ENTRIES, VERB_ROOTS, type CefrLevel } from "@helle/corpus";

export interface LearnerSettings {
  uiLocale: "fr" | "en";
  theme: "paper-light" | "slate-dark";
  glassOpacityPercent: number;
  germanFontFloorPx: number;
  showSyllableDots: boolean;
  audioSpeed: 0.8 | 1.0;
  activeCefrFilter: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  calibrationCompleted: boolean;
  aiMode: "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN";
}

export interface StoredCardRow {
  lexemeId: string;
  dueIso: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: number;
  lastReviewIso?: string;
  averageLatencyMs: number;
}

export interface StoredConfusionRow {
  pairKey: string;
  leftId: string;
  rightId: string;
  category: "PREFIX" | "CASE_PIN" | "STRESS_SHIFT" | "ROOT_SIMILARITY";
  occurrences: number;
  lastSeenIso: string;
}

export interface HelleDatabaseSnapshot {
  schemaVersion: 1;
  settings: LearnerSettings;
  cards: Record<string, StoredCardRow>;
  confusions: StoredConfusionRow[];
}

export interface PersistenceDriver {
  load(): HelleDatabaseSnapshot | null;
  save(snapshot: HelleDatabaseSnapshot): void;
}

export const DEFAULT_SETTINGS: LearnerSettings = {
  uiLocale: "fr",
  theme: "paper-light",
  glassOpacityPercent: 72,
  germanFontFloorPx: 17,
  showSyllableDots: true,
  audioSpeed: 1.0,
  activeCefrFilter: "ALL",
  activeCornelsenTopicId: "ALL",
  calibrationCompleted: false,
  aiMode: "OFFLINE_COMPOSER",
};

export function createDefaultSnapshot(): HelleDatabaseSnapshot {
  return {
    schemaVersion: 1,
    settings: { ...DEFAULT_SETTINGS },
    cards: {},
    confusions: [],
  };
}

export function createMemoryDriver(initial?: HelleDatabaseSnapshot): PersistenceDriver {
  let state: HelleDatabaseSnapshot | null = initial ?? null;
  return {
    load: () => (state ? structuredClone(state) : null),
    save: (next) => {
      state = structuredClone(next);
    },
  };
}

export function createBrowserOrNativeDriver(storageKey = "helle.localdb.v1"): PersistenceDriver {
  return {
    load(): HelleDatabaseSnapshot | null {
      try {
        const win = globalThis as unknown as {
          helleNativeSnapshot?: string;
          localStorage?: Storage;
        };
        const raw = win.helleNativeSnapshot ?? win.localStorage?.getItem(storageKey);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as HelleDatabaseSnapshot;
        if (parsed.schemaVersion !== 1) return null;
        return {
          schemaVersion: 1,
          settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
          cards: parsed.cards ?? {},
          confusions: parsed.confusions ?? [],
        };
      } catch {
        return null;
      }
    },
    save(snapshot: HelleDatabaseSnapshot): void {
      const serialized = JSON.stringify(snapshot);
      try {
        const win = globalThis as unknown as {
          localStorage?: Storage;
          webkit?: { messageHandlers?: { helleBridge?: { postMessage: (msg: unknown) => void } } };
        };
        win.localStorage?.setItem(storageKey, serialized);
        win.webkit?.messageHandlers?.helleBridge?.postMessage({
          action: "persistSnapshot",
          payload: serialized,
        });
      } catch {
        // Ignore quota errors in restricted sandboxes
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

  for (const root of VERB_ROOTS) {
    for (const d of root.derivatives) {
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

  return rows.join("\n");
}
