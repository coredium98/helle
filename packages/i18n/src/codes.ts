export const STRAND_IDS = {
  COURSE: "STRAND_COURSE",
  GRAMMAR: "STRAND_GRAMMAR",
  MORPHOLOGY: "STRAND_MORPHOLOGY",
  NOUNS: "STRAND_NOUNS",
  CASES: "STRAND_CASES",
  CORNELSEN: "STRAND_CORNELSEN",
  BERLIN: "STRAND_BERLIN",
  PRACTICE: "STRAND_PRACTICE",
  FLUENCY: "STRAND_FLUENCY",
  SETTINGS: "STRAND_SETTINGS",
} as const;

export type StrandId = (typeof STRAND_IDS)[keyof typeof STRAND_IDS];

export const LEARNING_STRAND_ORDER: readonly StrandId[] = [
  STRAND_IDS.COURSE,
  STRAND_IDS.GRAMMAR,
  STRAND_IDS.PRACTICE,
  STRAND_IDS.BERLIN,
  STRAND_IDS.FLUENCY,
];

export const REFERENCE_STRAND_ORDER: readonly StrandId[] = [
  STRAND_IDS.MORPHOLOGY,
  STRAND_IDS.NOUNS,
  STRAND_IDS.CASES,
  STRAND_IDS.CORNELSEN,
];

export const STRAND_ORDER: readonly StrandId[] = [
  ...LEARNING_STRAND_ORDER,
  ...REFERENCE_STRAND_ORDER,
];

export const LOCALE_BCP47 = {
  fr: "fr-CA",
  en: "en-US",
} as const;

export const LOCALE_BADGE_CODE = {
  fr: "FR-QC",
  en: "EN-US",
} as const;

export const MORPHOLOGY_VIEWS = {
  TREE: "VIEW_MAGNETIC_TREE",
  COMPASS: "VIEW_SPATIAL_COMPASS",
  MATRIX: "VIEW_CROSS_MATRIX",
  NOUNS: "VIEW_NOUNS_KOMPOSITA",
  CASES: "VIEW_CASES_PREPOSITIONS",
} as const;

export type MorphologyViewId = (typeof MORPHOLOGY_VIEWS)[keyof typeof MORPHOLOGY_VIEWS];

export const MORPHOLOGY_VIEW_ORDER: readonly MorphologyViewId[] = [
  MORPHOLOGY_VIEWS.TREE,
  MORPHOLOGY_VIEWS.MATRIX,
];

export const CORNELSEN_VOLUME_FILTERS = ["ALL", "A1-B1", "B2-C1"] as const;
export type CornelsenVolumeFilter = (typeof CORNELSEN_VOLUME_FILTERS)[number];

export const VOICE_STATUS_CODES = {
  PREMIUM_READY: "VOICE_STATUS_PREMIUM_READY",
  COMPACT_ONLY: "VOICE_STATUS_COMPACT_ONLY",
  UNAVAILABLE: "VOICE_STATUS_UNAVAILABLE",
} as const;

export type VoiceStatusCode = (typeof VOICE_STATUS_CODES)[keyof typeof VOICE_STATUS_CODES];

export const SPEECH_RECOGNITION_CODES = {
  IDLE: "STT_STATUS_IDLE",
  LISTENING: "STT_STATUS_LISTENING",
  MATCHED: "STT_STATUS_MATCHED",
  PARTIAL: "STT_STATUS_PARTIAL",
  UNAVAILABLE: "STT_STATUS_UNAVAILABLE",
} as const;

export type SpeechRecognitionCode =
  (typeof SPEECH_RECOGNITION_CODES)[keyof typeof SPEECH_RECOGNITION_CODES];

export const ANSWER_OUTCOME_CODES = {
  EXACT_MATCH: "ANSWER_EXACT_MATCH",
  SPELLING_TRANSPOSITION: "ANSWER_SPELLING_TRANSPOSITION",
  DIACRITIC_APPROXIMATION: "ANSWER_DIACRITIC_APPROXIMATION",
  ABLAUT_TENSE_MIXUP: "ANSWER_ABLAUT_TENSE_MIXUP",
  UNSPLIT_SEPARABLE: "ANSWER_UNSPLIT_SEPARABLE",
  GRAMMAR_MISMATCH: "ANSWER_GRAMMAR_MISMATCH",
} as const;

export type AnswerOutcomeCode = (typeof ANSWER_OUTCOME_CODES)[keyof typeof ANSWER_OUTCOME_CODES];

export const BRACKET_KIND_CODES = {
  SEPARABLE_V2: "BRACKET_SEPARABLE_V2",
  PERFEKT_OR_MODAL: "BRACKET_PERFEKT_OR_MODAL",
  NEBENSATZ: "BRACKET_NEBENSATZ",
} as const;

export type BracketKindCode = (typeof BRACKET_KIND_CODES)[keyof typeof BRACKET_KIND_CODES];

export const PRODUCTION_TIER_CODES = {
  BRICK_ASSEMBLY: "TIER_BRICK_ASSEMBLY",
  MORPHEME_CLOZE: "TIER_MORPHEME_CLOZE",
  FULL_OUTPUT: "TIER_FULL_OUTPUT",
} as const;

export type ProductionTierCode = (typeof PRODUCTION_TIER_CODES)[keyof typeof PRODUCTION_TIER_CODES];

export const HELLE_APP_VERSION = "1.5.1" as const;
export const HELLE_RELEASES_URL = "https://github.com/coredium98/helle/releases" as const;
export const HELLE_LATEST_RELEASE_API_URL =
  "https://api.github.com/repos/coredium98/helle/releases/latest" as const;

export const UPDATE_STATUS_CODES = {
  IDLE: "UPDATE_STATUS_IDLE",
  CHECKING: "UPDATE_STATUS_CHECKING",
  UP_TO_DATE: "UPDATE_STATUS_UP_TO_DATE",
  AVAILABLE: "UPDATE_STATUS_AVAILABLE",
  ERROR: "UPDATE_STATUS_ERROR",
} as const;

export type UpdateStatusCode = (typeof UPDATE_STATUS_CODES)[keyof typeof UPDATE_STATUS_CODES];

export const NATIVE_MENU_COMMANDS = {
  TOGGLE_SIDEBAR: "toggleSidebar",
  TOGGLE_INSPECTOR: "toggleInspector",
  OPEN_SETTINGS: "openSettings",
  CHECK_UPDATES: "checkUpdates",
  OPEN_SEARCH: "openSearch",
  EXPORT_CSV: "exportCsv",
  EXPORT_ANKI: "exportAnki",
  STRAND_1: "strand1",
  STRAND_2: "strand2",
  STRAND_3: "strand3",
  STRAND_4: "strand4",
  STRAND_5: "strand5",
  STRAND_6: "strand6",
  STRAND_7: "strand7",
  STRAND_8: "strand8",
  STRAND_9: "strand9",
  RUN_CALIBRATION: "runCalibration",
  PLAY_SELECTION: "playSelection",
  ZOOM_IN: "zoomIn",
  ZOOM_OUT: "zoomOut",
  ZOOM_RESET: "zoomReset",
  CLOSE_OR_DISMISS: "closeOrDismiss",
} as const;

export type NativeMenuCommand = (typeof NATIVE_MENU_COMMANDS)[keyof typeof NATIVE_MENU_COMMANDS];
