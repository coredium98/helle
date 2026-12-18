import type { CefrLevel, CompassSector, FluencySequence } from "./schemas";

export const DEFAULT_CORPUS_SELECTION = {
  ROOT_ID: "root_v_kommen",
  VERB_ID: "lex_v_ankommen_01",
  DUAL_SAMPLE_ROOT_ID: "root_v_fahren",
  DUAL_SAMPLE_VERB_ID: "lex_v_umfahren_sep_01",
  XRAY_SAMPLE_SENTENCE: "Ich drucke Ihre Meldebescheinigung im Bürgeramt sofort aus.",
} as const;

export interface CompassGridCellSpec {
  readonly cellId: "NW" | "N" | "NE" | "W" | "CENTER" | "E" | "SW" | "S" | "SE";
  readonly i18nKey:
    | "compass.cell.NW"
    | "compass.cell.N"
    | "compass.cell.NE"
    | "compass.cell.W"
    | "compass.cell.CENTER"
    | "compass.cell.E"
    | "compass.cell.SW"
    | "compass.cell.S"
    | "compass.cell.SE";
  readonly sectors: readonly CompassSector[];
}

export const COMPASS_GRID_SPEC: readonly CompassGridCellSpec[] = [
  { cellId: "NW", i18nKey: "compass.cell.NW", sectors: ["NORTHWEST"] },
  { cellId: "N", i18nKey: "compass.cell.N", sectors: ["NORTH"] },
  { cellId: "NE", i18nKey: "compass.cell.NE", sectors: ["NORTHEAST"] },
  { cellId: "W", i18nKey: "compass.cell.W", sectors: ["WEST", "INWARD"] },
  { cellId: "CENTER", i18nKey: "compass.cell.CENTER", sectors: [] },
  { cellId: "E", i18nKey: "compass.cell.E", sectors: ["EAST", "OUTWARD"] },
  { cellId: "SW", i18nKey: "compass.cell.SW", sectors: ["SOUTHWEST"] },
  { cellId: "S", i18nKey: "compass.cell.S", sectors: ["SOUTH"] },
  { cellId: "SE", i18nKey: "compass.cell.SE", sectors: ["SOUTHEAST", "TARGET", "CYCLE"] },
];

export const MATRIX_PREFIX_IDS: readonly string[] = [
  "pfx_an_sep",
  "pfx_ab_sep",
  "pfx_auf_sep",
  "pfx_aus_sep",
  "pfx_ein_sep",
  "pfx_mit_sep",
  "pfx_vor_sep",
  "pfx_zu_sep",
  "pfx_be_insep",
  "pfx_ver_insep",
  "pfx_er_insep",
  "pfx_ueber_dual",
  "pfx_um_dual",
];

export interface CalibrationBandSpec {
  readonly cefr: CefrLevel;
  readonly rankRangeLabel: string;
  readonly sampleLexemeIds: readonly string[];
  readonly imputedMaxFrequencyRank: number;
}

export const CALIBRATION_BANDS: readonly CalibrationBandSpec[] = [
  {
    cefr: "A1",
    rankRangeLabel: "SUBTLEX 1-120",
    sampleLexemeIds: [
      "lex_v_ankommen_01",
      "lex_v_aufstehen_01",
      "lex_v_bekommen_01",
      "lex_v_einkaufen_01",
      "lex_v_aufmachen_01",
      "lex_n_termin_01",
    ],
    imputedMaxFrequencyRank: 120,
  },
  {
    cefr: "A2",
    rankRangeLabel: "SUBTLEX 121-220",
    sampleLexemeIds: [
      "lex_v_vorstellen_01",
      "lex_v_nachdenken_01",
      "lex_v_unterschreiben_01",
      "lex_v_einrichten_01",
      "lex_n_mietvertrag_01",
      "lex_n_buergeramt_01",
    ],
    imputedMaxFrequencyRank: 220,
  },
  {
    cefr: "B1",
    rankRangeLabel: "SUBTLEX 221-340",
    sampleLexemeIds: [
      "lex_v_abhaengen_01",
      "lex_v_mitteilen_01",
      "lex_v_uebersetzen_insep_01",
      "lex_n_meldebescheinigung_01",
      "lex_n_entscheidung_01",
      "lex_adj_zustaendig_01",
    ],
    imputedMaxFrequencyRank: 340,
  },
  {
    cefr: "B2",
    rankRangeLabel: "SUBTLEX 341-480",
    sampleLexemeIds: [
      "lex_v_umfahren_sep_01",
      "lex_v_umfahren_insep_01",
      "lex_v_hinweisen_01",
      "lex_v_widersprechen_01",
      "lex_n_pruefungsbericht_01",
      "lex_adj_verbindlich_01",
    ],
    imputedMaxFrequencyRank: 480,
  },
  {
    cefr: "C1",
    rankRangeLabel: "SUBTLEX 481+",
    sampleLexemeIds: [
      "lex_v_umgehen_insep_01",
      "lex_v_umschreiben_insep_01",
      "lex_v_durchschauen_insep_01",
      "lex_v_widerlegen_01",
      "lex_n_jahresabschluss_01",
      "lex_n_voraussetzung_01",
    ],
    imputedMaxFrequencyRank: 999,
  },
];

export const DEFAULT_PRECHECKED_CALIBRATION_IDS: readonly string[] = [
  "lex_v_ankommen_01",
  "lex_v_aufstehen_01",
  "lex_v_bekommen_01",
  "lex_v_einkaufen_01",
  "lex_v_aufmachen_01",
  "lex_n_termin_01",
];

export const FLUENCY_STARTER_SEQUENCES: readonly FluencySequence[] = [
  {
    id: "shd_01",
    cefr: "A1",
    requiredLexemeIds: ["lex_v_ankommen_01"],
    syllableWords: ["Ich", "kom·me", "mor·gen", "am", "Ost·kreuz", "an."],
    plain: "Ich komme morgen am Ostkreuz an.",
    translation: {
      fr: "J'arrive demain à Ostkreuz.",
      en: "I arrive at Ostkreuz tomorrow.",
    },
  },
  {
    id: "shd_02",
    cefr: "A1",
    requiredLexemeIds: ["lex_v_abholen_01"],
    syllableWords: ["Ich", "ho·le", "dich", "um", "acht", "Uhr", "ab."],
    plain: "Ich hole dich um acht Uhr ab.",
    translation: {
      fr: "Je passe te chercher à huit heures.",
      en: "I will pick you up at eight o'clock.",
    },
  },
  {
    id: "shd_03",
    cefr: "A1",
    requiredLexemeIds: ["lex_v_mitnehmen_01", "lex_v_einkaufen_01"],
    syllableWords: ["Wir", "kau·fen", "sams·tags", "auf", "dem", "Markt", "ein."],
    plain: "Wir kaufen samstags auf dem Markt ein.",
    translation: {
      fr: "Nous faisons l'épicerie au marché le samedi.",
      en: "We do our grocery shopping at the market on Saturdays.",
    },
  },
  {
    id: "shd_04",
    cefr: "A2",
    requiredLexemeIds: ["lex_v_ausdrucken_01", "lex_n_mietvertrag_01"],
    syllableWords: ["Ich", "dru·cke", "den", "Miet·ver·trag", "so·fort", "aus."],
    plain: "Ich drucke den Mietvertrag sofort aus.",
    translation: {
      fr: "J'imprime le bail tout de suite.",
      en: "I am printing out the lease right away.",
    },
  },
  {
    id: "shd_05",
    cefr: "B1",
    requiredLexemeIds: ["lex_n_meldebescheinigung_01"],
    syllableWords: ["Oh·ne", "die", "Mel·de·be·schei·ni·gung", "geht", "es", "nicht."],
    plain: "Ohne die Meldebescheinigung geht es nicht.",
    translation: {
      fr: "Sans le certificat de domicile, cela ne passe pas.",
      en: "Without the registration certificate, it will not work.",
    },
  },
  {
    id: "shd_06",
    cefr: "B1",
    requiredLexemeIds: ["lex_v_ankommen_01"],
    syllableWords: ["Gib", "mir", "bit·te", "kurz", "Be·scheid."],
    plain: "Gib mir bitte kurz Bescheid.",
    translation: {
      fr: "Fais-moi vite signe, s'il te plaît.",
      en: "Please let me know briefly.",
    },
  },
  {
    id: "shd_07",
    cefr: "B2",
    requiredLexemeIds: ["lex_adj_verfuegbar_01"],
    syllableWords: ["Für", "Rück·fra·gen", "ste·he", "ich", "zur", "Ver·fü·gung."],
    plain: "Für Rückfragen stehe ich zur Verfügung.",
    translation: {
      fr: "Je reste à disposition pour toute question.",
      en: "I remain available for follow-up questions.",
    },
  },
  {
    id: "shd_08",
    cefr: "C1",
    requiredLexemeIds: ["lex_v_widerlegen_01", "lex_n_pruefungsbericht_01"],
    syllableWords: ["Der", "Prü·fungs·be·richt", "wi·der·legt", "den", "Ver·dacht."],
    plain: "Der Prüfungsbericht widerlegt den Verdacht.",
    translation: {
      fr: "Le rapport d'audit réfute le soupçon.",
      en: "The audit report refutes the suspicion.",
    },
  },
];

export const COMPOUND_MORPHEME_STEMS: readonly string[] = [
  "kranken",
  "versicherung",
  "karte",
  "melde",
  "bescheinigung",
  "wohnung",
  "geber",
  "bestätigung",
  "steuer",
  "identifikation",
  "nummer",
  "jahres",
  "abschluss",
  "bericht",
  "prüfung",
  "leiter",
  "bürger",
  "finanz",
  "amt",
  "miet",
  "vertrag",
  "neben",
  "kosten",
  "voraus",
  "zahlung",
  "setzung",
  "zusammen",
  "hang",
  "verkehr",
  "schild",
  "bahn",
  "steig",
  "konto",
  "auszug",
  "rück",
  "stellung",
  "abrechnung",
  "bewerbung",
  "mappe",
  "besprechung",
  "raum",
  "schreib",
  "tisch",
];

export const SEPARABLE_PARTICLES: ReadonlySet<string> = new Set([
  "an",
  "ab",
  "auf",
  "aus",
  "ein",
  "mit",
  "vor",
  "nach",
  "zu",
  "um",
  "los",
  "zurück",
  "vorbei",
  "weiter",
  "hin",
  "statt",
  "kennen",
  "wieder",
  "über",
  "durch",
  "infrage",
  "bescheid",
]);

export const AUXILIARY_AND_MODAL_FORMS: ReadonlySet<string> = new Set([
  "habe",
  "hast",
  "hat",
  "haben",
  "habt",
  "bin",
  "bist",
  "ist",
  "sind",
  "seid",
  "kann",
  "kannst",
  "können",
  "muss",
  "musst",
  "müssen",
  "darf",
  "darfst",
  "dürfen",
  "will",
  "willst",
  "wollen",
  "soll",
  "sollst",
  "sollen",
  "werde",
  "wirst",
  "wird",
  "werden",
]);

export const SUBORDINATING_CONJUNCTIONS: ReadonlySet<string> = new Set([
  "weil",
  "dass",
  "ob",
  "obwohl",
  "wenn",
  "während",
  "bevor",
  "nachdem",
  "sobald",
  "solange",
  "falls",
  "damit",
  "sodass",
  "weshalb",
  "bis",
  "als",
  "wie",
  "warum",
]);

/**
 * Strong Class I Ablaut stems where swapping `ei` <-> `ie` changes tense/mood
 * (e.g. `schreibe` present vs `schrieb` / `schriebe` past) and must never be
 * misclassified as a harmless visual letter transposition.
 */
export const STRONG_CLASS1_ABLAUT_STEMS: readonly { presentSub: string; pastSub: string }[] = [
  { presentSub: "schreib", pastSub: "schrieb" },
  { presentSub: "bleib", pastSub: "blieb" },
  { presentSub: "steig", pastSub: "stieg" },
  { presentSub: "schein", pastSub: "schien" },
  { presentSub: "weis", pastSub: "wies" },
  { presentSub: "greif", pastSub: "griff" },
  { presentSub: "treib", pastSub: "trieb" },
  { presentSub: "entscheid", pastSub: "entschied" },
  { presentSub: "leid", pastSub: "litt" },
  { presentSub: "reit", pastSub: "ritt" },
];

export const ROOT_CONFUSION_PARTNERS: Readonly<Record<string, string>> = {
  root_v_stellen: "root_v_stehen",
  root_v_stehen: "root_v_stellen",
  root_v_setzen: "root_v_sitzen",
  root_v_sitzen: "root_v_setzen",
  root_v_legen: "root_v_haengen",
  root_v_haengen: "root_v_legen",
  root_v_druecken: "root_v_drucken",
  root_v_drucken: "root_v_druecken",
};

export const DIRECT_LEXEME_CONFUSION_PARTNERS: Readonly<
  Record<
    string,
    { partnerId: string; category: "PREFIX" | "CASE_PIN" | "STRESS_SHIFT" | "ROOT_SIMILARITY" }
  >
> = {
  lex_v_besuchen_01: { partnerId: "lex_v_versuchen_01", category: "PREFIX" },
  lex_v_versuchen_01: { partnerId: "lex_v_besuchen_01", category: "PREFIX" },
  lex_v_ausdruecken_01: { partnerId: "lex_v_ausdrucken_01", category: "ROOT_SIMILARITY" },
  lex_v_ausdrucken_01: { partnerId: "lex_v_ausdruecken_01", category: "ROOT_SIMILARITY" },
  lex_v_wiederholen_insep_01: { partnerId: "lex_v_widerlegen_01", category: "PREFIX" },
  lex_v_widerlegen_01: { partnerId: "lex_v_wiederholen_insep_01", category: "PREFIX" },
  lex_v_anmachen_01: { partnerId: "lex_v_aufmachen_01", category: "PREFIX" },
  lex_v_aufmachen_01: { partnerId: "lex_v_anmachen_01", category: "PREFIX" },
  lex_v_ausmachen_01: { partnerId: "lex_v_zumachen_01", category: "PREFIX" },
  lex_v_zumachen_01: { partnerId: "lex_v_ausmachen_01", category: "PREFIX" },
};
