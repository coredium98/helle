import { ADJECTIVE_ENTRIES } from "./adjectives";
import { BERLIN_DIALOGUES } from "./berlin-dialogues";
import { stripPrefixHyphen } from "./conjugation";
import { CORNELSEN_TOPICS } from "./cornelsen-index";
import { FOUNDATION_LEXEMES } from "./foundation-lexicon";
import { FUNCTIONAL_COLLOCATIONS, SPATIAL_PREPOSITIONS } from "./grammar-spatial";
import { GRAMMAR_THEORY_MODULES } from "./grammar-theory";
import { COURSE_UNITS } from "./guided-course";
import { NOUN_ENTRIES } from "./nouns";
import { PREFIX_ENTRIES } from "./prefixes";
import type {
  AdjectiveEntry,
  BerlinDialogue,
  CefrLevel,
  CompassSector,
  CornelsenTopic,
  CourseUnit,
  DerivedVerb,
  FoundationLexeme,
  GrammarTheoryModule,
  NounEntry,
  PrefixEntry,
  Separability,
  VerbRoot,
} from "./schemas";
import { VERB_ROOTS } from "./verbs/index";

export type LexemeEntityKind = "VERB" | "NOUN" | "ADJECTIVE" | "FOUNDATION";

export const ALL_DERIVED_VERBS: readonly DerivedVerb[] = VERB_ROOTS.flatMap((r) => r.derivatives);

export const VERB_ROOT_BY_ID: ReadonlyMap<string, VerbRoot> = new Map(
  VERB_ROOTS.map((r) => [r.id, r]),
);

export const DERIVED_VERB_BY_ID: ReadonlyMap<string, DerivedVerb> = new Map(
  ALL_DERIVED_VERBS.map((d) => [d.id, d]),
);

const surfaceMap = new Map<string, DerivedVerb[]>();
for (const d of ALL_DERIVED_VERBS) {
  for (const key of [d.verb.toLowerCase(), d.partizipII.toLowerCase()]) {
    const existing = surfaceMap.get(key) ?? [];
    if (!existing.some((item) => item.id === d.id)) {
      existing.push(d);
    }
    surfaceMap.set(key, existing);
  }
}
export const DERIVED_VERBS_BY_SURFACE: ReadonlyMap<string, readonly DerivedVerb[]> = surfaceMap;

export const NOUN_BY_ID: ReadonlyMap<string, NounEntry> = new Map(
  NOUN_ENTRIES.map((n) => [n.id, n]),
);

export const NOUN_BY_LOWER_SURFACE: ReadonlyMap<string, NounEntry> = new Map(
  NOUN_ENTRIES.map((n) => [n.noun.toLowerCase(), n]),
);

export const ADJECTIVE_BY_ID: ReadonlyMap<string, AdjectiveEntry> = new Map(
  ADJECTIVE_ENTRIES.map((a) => [a.id, a]),
);

export const ADJECTIVE_BY_LOWER_SURFACE: ReadonlyMap<string, AdjectiveEntry> = new Map(
  ADJECTIVE_ENTRIES.map((a) => [a.lemma.toLowerCase(), a]),
);

export const PREFIX_BY_ID: ReadonlyMap<string, PrefixEntry> = new Map(
  PREFIX_ENTRIES.map((p) => [p.id, p]),
);

export const PREFIX_BY_RAW: ReadonlyMap<string, PrefixEntry> = new Map(
  PREFIX_ENTRIES.map((p) => [p.prefix, p]),
);

const sectorMap = new Map<CompassSector, PrefixEntry[]>();
for (const p of PREFIX_ENTRIES) {
  const list = sectorMap.get(p.sector) ?? [];
  list.push(p);
  sectorMap.set(p.sector, list);
}
export const PREFIXES_BY_SECTOR: ReadonlyMap<CompassSector, readonly PrefixEntry[]> = sectorMap;

export const CORNELSEN_TOPIC_BY_ID: ReadonlyMap<string, CornelsenTopic> = new Map(
  CORNELSEN_TOPICS.map((c) => [c.id, c]),
);

export const FOUNDATION_BY_ID: ReadonlyMap<string, FoundationLexeme> = new Map(
  FOUNDATION_LEXEMES.map((f) => [f.id, f]),
);

export const GRAMMAR_MODULE_BY_ID: ReadonlyMap<string, GrammarTheoryModule> = new Map(
  GRAMMAR_THEORY_MODULES.map((m) => [m.id, m]),
);

export const COURSE_UNIT_BY_ID: ReadonlyMap<string, CourseUnit> = new Map(
  COURSE_UNITS.map((u) => [u.id, u]),
);

export const DIALOGUE_BY_ID: ReadonlyMap<string, BerlinDialogue> = new Map(
  BERLIN_DIALOGUES.map((d) => [d.id, d]),
);

const kindMap = new Map<string, LexemeEntityKind>();
for (const d of ALL_DERIVED_VERBS) kindMap.set(d.id, "VERB");
for (const n of NOUN_ENTRIES) kindMap.set(n.id, "NOUN");
for (const a of ADJECTIVE_ENTRIES) kindMap.set(a.id, "ADJECTIVE");
for (const f of FOUNDATION_LEXEMES) kindMap.set(f.id, "FOUNDATION");
export const LEXEME_KIND_BY_ID: ReadonlyMap<string, LexemeEntityKind> = kindMap;

export function getLexemeCefrById(id: string): CefrLevel {
  return (
    FOUNDATION_BY_ID.get(id)?.cefr ??
    DERIVED_VERB_BY_ID.get(id)?.cefr ??
    NOUN_BY_ID.get(id)?.cefr ??
    ADJECTIVE_BY_ID.get(id)?.cefr ??
    "A1"
  );
}

export const TOTAL_OPEN_CORPUS_ITEMS: number =
  FOUNDATION_LEXEMES.length +
  VERB_ROOTS.length +
  ALL_DERIVED_VERBS.length +
  NOUN_ENTRIES.length +
  ADJECTIVE_ENTRIES.length +
  SPATIAL_PREPOSITIONS.length +
  FUNCTIONAL_COLLOCATIONS.length;

export interface SyllableFormatOptions {
  showDots: boolean;
  showVowelLength?: boolean;
  syllablesWithLength?: string;
}

export function formatSyllableDisplay(
  syllables: string,
  optionsOrShowDots: boolean | SyllableFormatOptions,
): string {
  const opts: SyllableFormatOptions =
    typeof optionsOrShowDots === "boolean" ? { showDots: optionsOrShowDots } : optionsOrShowDots;
  const source =
    opts.showVowelLength && opts.syllablesWithLength ? opts.syllablesWithLength : syllables;
  return opts.showDots ? source : source.replaceAll("·", "");
}

export function splitWordIntoSyllables(syllableWord: string): string[] {
  return syllableWord.split("·").filter(Boolean);
}

/**
 * Formats a separable Partizip II token with the visual `·[ge]·` wedge strictly at
 * the authentic `${prefix}ge${stem}` boundary so inseparable stems containing "ge"
 * (such as `ergeben` or `vergehen`) are never split falsely.
 */
export function formatPartizipWithGeWedge(
  surfaceWord: string,
  separability?: Separability,
  prefixRaw?: string,
  stressedSyllableIndex?: number,
): string {
  const stripped = surfaceWord.replace(/[.,!?;:]/g, "");
  const punctuation = surfaceWord.slice(stripped.length);

  if (separability === "INSEPARABLE") {
    return surfaceWord;
  }
  if (separability === "DUAL_STRESS" && stressedSyllableIndex !== 0) {
    return surfaceWord;
  }

  if (prefixRaw) {
    const pfx = stripPrefixHyphen(prefixRaw);
    const lower = stripped.toLowerCase();
    const expectedStart = `${pfx.toLowerCase()}ge`;
    if (lower.startsWith(expectedStart) && stripped.length > expectedStart.length + 2) {
      const head = stripped.slice(0, pfx.length);
      const tail = stripped.slice(pfx.length + 2);
      return `${head}·[ge]·${tail}${punctuation}`;
    }
    return surfaceWord;
  }

  // Generic clause fallback when only the token is provided: match known separable prefixes
  for (const p of PREFIX_ENTRIES) {
    if (p.separability === "INSEPARABLE") continue;
    const pfx = stripPrefixHyphen(p.prefix);
    const lower = stripped.toLowerCase();
    if (lower.startsWith(`${pfx.toLowerCase()}ge`) && stripped.length > pfx.length + 4) {
      const head = stripped.slice(0, pfx.length);
      const tail = stripped.slice(pfx.length + 2);
      return `${head}·[ge]·${tail}${punctuation}`;
    }
  }

  return surfaceWord;
}

export interface CorpusSearchResult {
  id: string;
  kind: "UNIT" | "GRAMMAR" | "FOUNDATION" | "VERB" | "NOUN" | "ADJECTIVE" | "CORNELSEN";
  cefr: CefrLevel;
  titleDe: string;
  subtitle: string;
  rootId?: string;
  volume?: "A1-B1" | "B2-C1";
}

function computeSearchRank(q: string, headword: string, titleText: string): number {
  const hw = headword.toLowerCase();
  const tt = titleText.toLowerCase();
  if (hw === q || tt === q) return 0;
  if (hw.startsWith(q) || tt.startsWith(q)) return 1;
  if (hw.includes(q) || tt.includes(q)) return 2;
  return 3;
}

export function searchCorpus(
  rawQuery: string,
  locale: "fr" | "en",
  limit = 16,
): CorpusSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  const hits: Array<{ rank: number; order: number; item: CorpusSearchResult }> = [];
  const pushHit = (headword: string, item: CorpusSearchResult): void => {
    const rank = q ? computeSearchRank(q, headword, item.titleDe.replaceAll("·", "")) : 0;
    hits.push({ rank, order: hits.length, item });
  };

  for (const u of COURSE_UNITS) {
    const unitCode = `U${u.unitNumber}`;
    if (
      !q ||
      unitCode.toLowerCase().includes(q) ||
      u.title.fr.toLowerCase().includes(q) ||
      u.title.en.toLowerCase().includes(q) ||
      u.goal.fr.toLowerCase().includes(q) ||
      u.goal.en.toLowerCase().includes(q)
    ) {
      pushHit(unitCode, {
        id: u.id,
        kind: "UNIT",
        cefr: u.cefr,
        titleDe: `${unitCode} · ${u.title[locale]}`,
        subtitle: u.goal[locale],
      });
    }
  }

  for (const m of GRAMMAR_THEORY_MODULES) {
    if (
      !q ||
      m.title.fr.toLowerCase().includes(q) ||
      m.title.en.toLowerCase().includes(q) ||
      m.cornelsenRef.toLowerCase().includes(q)
    ) {
      pushHit(m.title[locale], {
        id: m.id,
        kind: "GRAMMAR",
        cefr: m.cefr,
        titleDe: m.title[locale],
        subtitle: m.cornelsenRef,
      });
    }
  }

  for (const f of FOUNDATION_LEXEMES) {
    if (
      !q ||
      f.german.toLowerCase().includes(q) ||
      f.meaning.fr.toLowerCase().includes(q) ||
      f.meaning.en.toLowerCase().includes(q)
    ) {
      pushHit(f.german, {
        id: f.id,
        kind: "FOUNDATION",
        cefr: f.cefr,
        titleDe: f.german,
        subtitle: f.meaning[locale],
      });
    }
  }

  for (const d of ALL_DERIVED_VERBS) {
    if (
      !q ||
      d.verb.toLowerCase().includes(q) ||
      d.natural.fr.toLowerCase().includes(q) ||
      d.natural.en.toLowerCase().includes(q) ||
      d.prefix.toLowerCase().includes(q)
    ) {
      pushHit(d.verb, {
        id: d.id,
        kind: "VERB",
        cefr: d.cefr,
        titleDe: d.syllables,
        subtitle: d.natural[locale],
        rootId: d.rootId,
      });
    }
  }

  for (const n of NOUN_ENTRIES) {
    if (
      !q ||
      n.noun.toLowerCase().includes(q) ||
      n.meaning.fr.toLowerCase().includes(q) ||
      n.meaning.en.toLowerCase().includes(q)
    ) {
      pushHit(n.noun, {
        id: n.id,
        kind: "NOUN",
        cefr: n.cefr,
        titleDe: `${n.article} ${n.syllables}`,
        subtitle: n.meaning[locale],
      });
    }
  }

  for (const a of ADJECTIVE_ENTRIES) {
    if (
      !q ||
      a.lemma.toLowerCase().includes(q) ||
      a.meaning.fr.toLowerCase().includes(q) ||
      a.meaning.en.toLowerCase().includes(q)
    ) {
      pushHit(a.lemma, {
        id: a.id,
        kind: "ADJECTIVE",
        cefr: a.cefr,
        titleDe: a.syllables,
        subtitle: a.meaning[locale],
      });
    }
  }

  for (const c of CORNELSEN_TOPICS) {
    if (
      !q ||
      c.titleDe.toLowerCase().includes(q) ||
      c.chapterCode.toLowerCase().includes(q) ||
      c.label.fr.toLowerCase().includes(q) ||
      c.label.en.toLowerCase().includes(q)
    ) {
      pushHit(c.chapterCode, {
        id: c.id,
        kind: "CORNELSEN",
        cefr: c.cefr,
        titleDe: c.chapterCode,
        subtitle: c.label[locale],
        volume: c.volume,
      });
    }
  }

  if (q) {
    hits.sort((a, b) => a.rank - b.rank || a.order - b.order);
  }
  return hits.slice(0, limit).map((h) => h.item);
}
