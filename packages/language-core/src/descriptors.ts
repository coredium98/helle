import type { UiLocale } from "@helle/i18n";

export const TARGET_LANGUAGE_CODES = {
  GERMAN: "de",
  FRENCH: "fr",
  ARABIC: "ar",
} as const;

export type TargetLanguageCode = (typeof TARGET_LANGUAGE_CODES)[keyof typeof TARGET_LANGUAGE_CODES];

export const TARGET_LANGUAGE_ORDER: readonly TargetLanguageCode[] = [
  TARGET_LANGUAGE_CODES.GERMAN,
  TARGET_LANGUAGE_CODES.FRENCH,
  TARGET_LANGUAGE_CODES.ARABIC,
];

export const SCRIPT_DIRECTION_CODES = {
  LTR: "ltr",
  RTL: "rtl",
} as const;

export type ScriptDirectionCode =
  (typeof SCRIPT_DIRECTION_CODES)[keyof typeof SCRIPT_DIRECTION_CODES];

export const WRITING_SCRIPT_CODES = {
  LATIN: "latin",
  ARABIC: "arabic",
} as const;

export type WritingScriptCode = (typeof WRITING_SCRIPT_CODES)[keyof typeof WRITING_SCRIPT_CODES];

export const SEGMENTATION_STRATEGY_CODES = {
  INTERPUNKT_SYLLABLE: "INTERPUNKT_SYLLABLE",
  LIGATURE_SAFE_ROOT_HIGHLIGHT: "LIGATURE_SAFE_ROOT_HIGHLIGHT",
} as const;

export type SegmentationStrategyCode =
  (typeof SEGMENTATION_STRATEGY_CODES)[keyof typeof SEGMENTATION_STRATEGY_CODES];

export const MORPHOLOGY_ENGINE_CODES = {
  PREFIX_AND_STEM_BRACKET: "PREFIX_AND_STEM_BRACKET",
  STEM_AND_REGISTER_CONJUGATION: "STEM_AND_REGISTER_CONJUGATION",
  TRICONSONANTAL_ROOT_AND_TUNISIAN_DERJA: "TRICONSONANTAL_ROOT_AND_TUNISIAN_DERJA",
} as const;

export type MorphologyEngineCode =
  (typeof MORPHOLOGY_ENGINE_CODES)[keyof typeof MORPHOLOGY_ENGINE_CODES];

export const LANGUAGE_PACK_STATUS_CODES = {
  ACTIVE: "ACTIVE",
  PLANNED: "PLANNED",
} as const;

export type LanguagePackStatusCode =
  (typeof LANGUAGE_PACK_STATUS_CODES)[keyof typeof LANGUAGE_PACK_STATUS_CODES];

export interface SpokenRegisterProfile {
  readonly code: string;
  readonly bcp47: string;
  readonly label: Record<UiLocale, string>;
  readonly familyContextNote: Record<UiLocale, string>;
}

export interface TunisianArabicBridgeConfig {
  readonly negationCircumfix: {
    readonly prefixArabic: string;
    readonly suffixArabic: string;
    readonly phoneticTemplate: string;
    readonly frenchBridgeNote: Record<UiLocale, string>;
  };
  readonly firstPersonMaghrebiFrame: {
    readonly singularPrefixArabic: string;
    readonly pluralPrefixArabic: string;
    readonly pluralSuffixArabic: string;
    readonly exampleSingular: { arabic: string; phonetic: string; gloss: Record<UiLocale, string> };
    readonly examplePlural: { arabic: string; phonetic: string; gloss: Record<UiLocale, string> };
  };
  readonly arabiziDigitMap: Readonly<Record<string, string>>;
}

export interface TargetLanguageDescriptor {
  readonly id: TargetLanguageCode;
  readonly nativeName: string;
  readonly displayName: Record<UiLocale, string>;
  readonly bcp47Primary: string;
  readonly bcp47Fallbacks: readonly string[];
  readonly direction: ScriptDirectionCode;
  readonly script: WritingScriptCode;
  readonly lineHeightRatio: number;
  readonly defaultFontFloorPx: number;
  readonly segmentationStrategy: SegmentationStrategyCode;
  readonly morphologyEngine: MorphologyEngineCode;
  readonly packStatus: LanguagePackStatusCode;
  readonly registers: readonly SpokenRegisterProfile[];
  readonly tunisianBridge?: TunisianArabicBridgeConfig;
}

export const TUNISIAN_ARABIC_BRIDGE_CONFIG: TunisianArabicBridgeConfig = {
  negationCircumfix: {
    prefixArabic: "ما",
    suffixArabic: "ش",
    phoneticTemplate: "mā [verbe] -sh",
    frenchBridgeNote: {
      fr: "Tenaille négative tunisienne ma ... -sh homologue au français ne ... pas (ex. ma nefhemsh = je ne comprends pas).",
      en: "Tunisian negative circumfix ma ... -sh wraps the verb like a two-part bracket (e.g. ma nefhemsh = I do not understand).",
    },
  },
  firstPersonMaghrebiFrame: {
    singularPrefixArabic: "ن",
    pluralPrefixArabic: "ن",
    pluralSuffixArabic: "و",
    exampleSingular: {
      arabic: "نَفْهَم",
      phonetic: "nefhem",
      gloss: { fr: "je comprends", en: "I understand" },
    },
    examplePlural: {
      arabic: "نَفْهْمُو",
      phonetic: "nefhmū",
      gloss: { fr: "on comprend / nous comprenons", en: "we understand" },
    },
  },
  arabiziDigitMap: {
    "2": "ء",
    "3": "ع",
    "5": "خ",
    "7": "ح",
    "8": "غ",
    "9": "ق",
  },
};

export const TARGET_LANGUAGE_REGISTRY: Readonly<
  Record<TargetLanguageCode, TargetLanguageDescriptor>
> = {
  de: {
    id: TARGET_LANGUAGE_CODES.GERMAN,
    nativeName: "Deutsch",
    displayName: {
      fr: "Allemand (Berlin & Standard)",
      en: "German (Berlin & Standard)",
    },
    bcp47Primary: "de-DE",
    bcp47Fallbacks: ["de-AT", "de-CH", "de"],
    direction: SCRIPT_DIRECTION_CODES.LTR,
    script: WRITING_SCRIPT_CODES.LATIN,
    lineHeightRatio: 1.55,
    defaultFontFloorPx: 17,
    segmentationStrategy: SEGMENTATION_STRATEGY_CODES.INTERPUNKT_SYLLABLE,
    morphologyEngine: MORPHOLOGY_ENGINE_CODES.PREFIX_AND_STEM_BRACKET,
    packStatus: LANGUAGE_PACK_STATUS_CODES.ACTIVE,
    registers: [
      {
        code: "DE_BERLIN_DAILY",
        bcp47: "de-DE",
        label: { fr: "Allemand berlinois quotidien", en: "Everyday Berlin German" },
        familyContextNote: {
          fr: "Registre parlé de Berlin couplé à l'écrit administratif et Cornelsen A1-C1.",
          en: "Spoken Berlin daily register paired with administrative German and Cornelsen A1-C1.",
        },
      },
    ],
  },
  fr: {
    id: TARGET_LANGUAGE_CODES.FRENCH,
    nativeName: "Français",
    displayName: {
      fr: "Français (Québec & International)",
      en: "French (Québec & International)",
    },
    bcp47Primary: "fr-CA",
    bcp47Fallbacks: ["fr-FR", "fr"],
    direction: SCRIPT_DIRECTION_CODES.LTR,
    script: WRITING_SCRIPT_CODES.LATIN,
    lineHeightRatio: 1.55,
    defaultFontFloorPx: 17,
    segmentationStrategy: SEGMENTATION_STRATEGY_CODES.INTERPUNKT_SYLLABLE,
    morphologyEngine: MORPHOLOGY_ENGINE_CODES.STEM_AND_REGISTER_CONJUGATION,
    packStatus: LANGUAGE_PACK_STATUS_CODES.PLANNED,
    registers: [
      {
        code: "FR_QC_SPOKEN",
        bcp47: "fr-CA",
        label: { fr: "Français québécois courant", en: "Everyday Québécois French" },
        familyContextNote: {
          fr: "Pont entre l'oral naturel québécois et le français écrit international.",
          en: "Bridges natural spoken Québécois French and international written French.",
        },
      },
      {
        code: "FR_INTL_STANDARD",
        bcp47: "fr-FR",
        label: { fr: "Français international", en: "International French" },
        familyContextNote: {
          fr: "Registre francophone partagé Europe / Maghreb / Amérique du Nord.",
          en: "Shared Francophone register across Europe, Maghreb, and North America.",
        },
      },
    ],
  },
  ar: {
    id: TARGET_LANGUAGE_CODES.ARABIC,
    nativeName: "العربية (تونسي وفصحى)",
    displayName: {
      fr: "Arabe (Tunisien familial & Racines standard)",
      en: "Arabic (Tunisian Family Derja & Standard Roots)",
    },
    bcp47Primary: "ar-TN",
    bcp47Fallbacks: ["ar-SA", "ar-EG", "ar"],
    direction: SCRIPT_DIRECTION_CODES.RTL,
    script: WRITING_SCRIPT_CODES.ARABIC,
    lineHeightRatio: 1.85,
    defaultFontFloorPx: 19,
    segmentationStrategy: SEGMENTATION_STRATEGY_CODES.LIGATURE_SAFE_ROOT_HIGHLIGHT,
    morphologyEngine: MORPHOLOGY_ENGINE_CODES.TRICONSONANTAL_ROOT_AND_TUNISIAN_DERJA,
    packStatus: LANGUAGE_PACK_STATUS_CODES.PLANNED,
    registers: [
      {
        code: "AR_TN_DERJA_FAMILY",
        bcp47: "ar-TN",
        label: {
          fr: "Tunisien parlé à la maison (Derja Tounsia)",
          en: "Spoken Tunisian Family Derja",
        },
        familyContextNote: {
          fr: "Langue parlée au quotidien entre un parent tunisien et ses enfants (tenaille ma ... -sh, verbes en n- / n-...-u, vocabulaire affectif et familial).",
          en: "Everyday home speech between a Tunisian parent and children (ma ... -sh negation, n- / n-...-u verb framing, warm family vocabulary).",
        },
      },
      {
        code: "AR_MSA_ROOT_BRIDGE",
        bcp47: "ar-SA",
        label: {
          fr: "Racines trilitères & lecture (Fusha)",
          en: "Triconsonantal Roots & Reading (MSA)",
        },
        familyContextNote: {
          fr: "Alphabet, voyelles harakat d'appui, livres jeunesse et racines de 3 consonnes communes à tout le monde arabophone.",
          en: "Script, optional harakat short vowels, children's books, and 3-consonant roots shared across Arabic.",
        },
      },
    ],
    tunisianBridge: TUNISIAN_ARABIC_BRIDGE_CONFIG,
  },
};

export function isValidTargetLanguageCode(raw: string | undefined): raw is TargetLanguageCode {
  return (
    raw === TARGET_LANGUAGE_CODES.GERMAN ||
    raw === TARGET_LANGUAGE_CODES.FRENCH ||
    raw === TARGET_LANGUAGE_CODES.ARABIC
  );
}

export function getTargetLanguageDescriptor(code: string | undefined): TargetLanguageDescriptor {
  if (isValidTargetLanguageCode(code)) {
    return TARGET_LANGUAGE_REGISTRY[code];
  }
  return TARGET_LANGUAGE_REGISTRY.de;
}
