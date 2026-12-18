import type { CornelsenTopic } from "./schemas";

export const CORNELSEN_TOPICS: CornelsenTopic[] = [
  {
    id: "corn_a1b1_praesens_vokal",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 2-3",
    shortTitle: {
      fr: "Mutations du radical",
      en: "Stem-vowel shifts",
    },
    cefr: "A1",
    titleDe: "Präsens und Verben mit Vokalwechsel",
    label: {
      fr: "A1-B1 · Kap. 2-3 : Présent et mutations vocaliques (fährst, sprichst)",
      en: "A1-B1 · Ch. 2-3: Present tense and stem-vowel shifts",
    },
    targetView: "TREE",
  },
  {
    id: "corn_a1b1_satzklammer_trennbar",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 8 & 27",
    shortTitle: {
      fr: "Séparables et tenaille V2",
      en: "Separable verbs and V2",
    },
    cefr: "A1",
    titleDe: "Trennbare und untrennbare Verben / Satzklammer",
    label: {
      fr: "A1-B1 · Kap. 8 & 27 : Verbes séparables, inséparables et tenaille V2",
      en: "A1-B1 · Ch. 8 & 27: Separable/inseparable verbs and sentence bracket",
    },
    targetView: "TREE",
  },
  {
    id: "corn_a1b1_genus_komposita",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 12-14",
    shortTitle: {
      fr: "Genres et Komposita",
      en: "Noun gender & Komposita",
    },
    cefr: "A1",
    titleDe: "Nomen: Genus, Plural und Komposita",
    label: {
      fr: "A1-B1 · Kap. 12-14 : Genre des noms, pluriels et mots composés",
      en: "A1-B1 · Ch. 12-14: Noun gender, plurals, and compound words",
    },
    targetView: "NOUNS",
  },
  {
    id: "corn_a1b1_perfekt",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 19-21",
    shortTitle: {
      fr: "Perfekt parlé (hat / ist)",
      en: "Spoken Perfekt (hat / ist)",
    },
    cefr: "A2",
    titleDe: "Perfekt mit haben und sein",
    label: {
      fr: "A1-B1 · Kap. 19-21 : Perfekt parlé (haben vs sein, insertion -ge-)",
      en: "A1-B1 · Ch. 19-21: Spoken Perfekt (haben vs sein, -ge- insertion)",
    },
    targetView: "TREE",
  },
  {
    id: "corn_a1b1_wechselpraep",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 35-37",
    shortTitle: {
      fr: "Espace Wo / Wohin",
      en: "Spatial Wo / Wohin",
    },
    cefr: "A2",
    titleDe: "Wechselpräpositionen und Positionsverben (Wo / Wohin)",
    label: {
      fr: "A1-B1 · Kap. 35-37 : Prépositions spatiales Wo (Dat.) vs Wohin (Acc.)",
      en: "A1-B1 · Ch. 35-37: Two-way spatial prepositions Wo vs Wohin",
    },
    targetView: "CASES",
  },
  {
    id: "corn_a1b1_nebensaetze",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 54-58",
    shortTitle: {
      fr: "Subordonnées (weil, dass)",
      en: "Subordinate clauses",
    },
    cefr: "B1",
    titleDe: "Nebensätze und Konnektoren (weil, dass, obwohl, deshalb)",
    label: {
      fr: "A1-B1 · Kap. 54-58 : Subordonnées et aimants d'ordre des mots",
      en: "A1-B1 · Ch. 54-58: Subordinate clauses and word-order connectors",
    },
    targetView: "CASES",
  },
  {
    id: "corn_a1b1_verben_praep",
    volume: "A1-B1",
    chapterCode: "A1-B1 · Kap. 66",
    shortTitle: {
      fr: "Verbes à préposition",
      en: "Prepositional verbs",
    },
    cefr: "B1",
    titleDe: "Verben mit Präpositionen (denken an, warten auf)",
    label: {
      fr: "A1-B1 · Kap. 66 : Verbes à préposition fixe et choix du cas",
      en: "A1-B1 · Ch. 66: Verbs with fixed prepositions and case governance",
    },
    targetView: "TREE",
  },
  {
    id: "corn_b2c1_wechselpraefixe",
    volume: "B2-C1",
    chapterCode: "B2-C1 · Kap. 4",
    shortTitle: {
      fr: "Bascule d'accent (um-, über-)",
      en: "Dual stress-shift prefixes",
    },
    cefr: "B2",
    titleDe: "Verben mit trennbaren und untrennbaren Präfixen (um-, über-, unter-, durch-)",
    label: {
      fr: "B2-C1 · Kap. 4 : Préfixes mixtes à bascule d'accent (Wechselpräfixe)",
      en: "B2-C1 · Ch. 4: Dual stress-shift prefixes (Wechselpräfixe)",
    },
    targetView: "TREE",
  },
  {
    id: "corn_b2c1_nomen_verb",
    volume: "B2-C1",
    chapterCode: "B2-C1 · Kap. 15",
    shortTitle: {
      fr: "Blocs Nom-Verbe B2-C1",
      en: "B2-C1 Noun-Verb chunks",
    },
    cefr: "B2",
    titleDe: "Nomen-Verb-Verbindungen (Funktionsverbgefüge)",
    label: {
      fr: "B2-C1 · Kap. 15 : Blocs nom-verbe professionnels (in Anspruch nehmen)",
      en: "B2-C1 · Ch. 15: Professional noun-verb collocations",
    },
    targetView: "CASES",
  },
  {
    id: "corn_b2c1_konnektoren_c1",
    volume: "B2-C1",
    chapterCode: "B2-C1 · Kap. 32-38",
    shortTitle: {
      fr: "Connecteurs et Génitif C1",
      en: "C1 Connectors & Genitive",
    },
    cefr: "C1",
    titleDe: "Komplexe Satzverbindungen und Genitivpräpositionen",
    label: {
      fr: "B2-C1 · Kap. 32-38 : Connecteurs avancés et prépositions administratives",
      en: "B2-C1 · Ch. 32-38: Advanced connectors and administrative prepositions",
    },
    targetView: "CASES",
  },
];
