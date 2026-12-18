import { z } from "zod";

export const CefrLevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1"]);
export type CefrLevel = z.infer<typeof CefrLevelSchema>;

export const LocalizedTextSchema = z.object({
  fr: z.string().min(1),
  en: z.string().min(1),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const SeparabilitySchema = z.enum(["SEPARABLE", "INSEPARABLE", "DUAL_STRESS"]);
export type Separability = z.infer<typeof SeparabilitySchema>;

export const CompassSectorSchema = z.enum([
  "NORTH",
  "NORTHEAST",
  "EAST",
  "SOUTHEAST",
  "SOUTH",
  "SOUTHWEST",
  "WEST",
  "NORTHWEST",
  "INWARD",
  "OUTWARD",
  "TARGET",
  "CYCLE",
]);
export type CompassSector = z.infer<typeof CompassSectorSchema>;

export const PrefixEntrySchema = z.object({
  id: z.string().regex(/^pfx_[a-z0-9_]+$/),
  prefix: z.string().min(2),
  separability: SeparabilitySchema,
  sector: CompassSectorSchema,
  literalGloss: LocalizedTextSchema,
  spatialVector: LocalizedTextSchema,
  svgPath: z.string().min(5),
});
export type PrefixEntry = z.infer<typeof PrefixEntrySchema>;

export const ClauseSentenceSchema = z.object({
  germanPlain: z.string().min(3),
  v2Token: z.string().min(1),
  closingToken: z.string(),
  natural: LocalizedTextSchema,
  literal: LocalizedTextSchema,
});
export type ClauseSentence = z.infer<typeof ClauseSentenceSchema>;

export const DerivedVerbSchema = z.object({
  id: z.string().regex(/^lex_v_[a-z0-9_]+$/),
  rootId: z.string().regex(/^root_v_[a-z0-9_]+$/),
  prefixId: z.string().regex(/^pfx_[a-z0-9_]+$/),
  prefix: z.string().min(2),
  verb: z.string().min(3),
  syllables: z.string().min(3),
  stressedSyllableIndex: z.number().int().min(0),
  separability: SeparabilitySchema,
  stressVariantNote: LocalizedTextSchema.optional(),
  pairLexemeId: z.string().optional(),
  auxiliary: z.enum(["hat", "ist", "hat/ist"]),
  valency: z.string().min(1),
  praeteritumRoot: z.string().min(2),
  partizipII: z.string().min(3),
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  cornelsenTopicId: z.string().regex(/^corn_[a-z0-9_]+$/),
  phonetics: z.object({
    fr: z.string().min(2),
    en: z.string().min(2),
  }),
  natural: LocalizedTextSchema,
  literal: LocalizedTextSchema,
  spokenRegisterNote: LocalizedTextSchema,
  falseFriendAlert: LocalizedTextSchema.optional(),
  clauses: z.object({
    hauptsatz: ClauseSentenceSchema,
    perfekt: ClauseSentenceSchema,
    nebensatz: ClauseSentenceSchema,
  }),
});
export type DerivedVerb = z.infer<typeof DerivedVerbSchema>;

export const VerbRootSchema = z.object({
  id: z.string().regex(/^root_v_[a-z0-9_]+$/),
  categoryId: z.string().regex(/^cat_[a-z0-9_]+$/),
  root: z.string().min(3),
  syllables: z.string().min(3),
  vowelLengthHint: z.enum(["LONG", "SHORT", "DIPHTHONG"]),
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  presentDuStem: z.string().min(2),
  presentErForm: z.string().min(2),
  praeteritumIch: z.string().min(2),
  partizipII: z.string().min(3),
  auxiliary: z.enum(["hat", "ist"]),
  phonetics: z.object({
    fr: z.string().min(2),
    en: z.string().min(2),
  }),
  natural: LocalizedTextSchema,
  literal: LocalizedTextSchema,
  spokenTense: z.string().min(3),
  spokenExplanation: LocalizedTextSchema,
  derivatives: z.array(DerivedVerbSchema).min(1),
});
export type VerbRoot = z.infer<typeof VerbRootSchema>;

export const VerbCategorySchema = z.object({
  id: z.string().regex(/^cat_[a-z0-9_]+$/),
  iconName: z.string().min(2),
  label: LocalizedTextSchema,
  rootIds: z.array(z.string()),
});
export type VerbCategory = z.infer<typeof VerbCategorySchema>;

export const GrammaticalGenderSchema = z.enum(["DER", "DIE", "DAS"]);
export type GrammaticalGender = z.infer<typeof GrammaticalGenderSchema>;

export const GenderSuffixRuleSchema = z.object({
  id: z.string().regex(/^sfx_[a-z0-9_]+$/),
  suffix: z.string().min(2),
  gender: GrammaticalGenderSchema,
  reliabilityPercent: z.number().min(80).max(100),
  explanation: LocalizedTextSchema,
  examples: z.array(z.string()).min(2),
  cornelsenTopicId: z.string(),
});
export type GenderSuffixRule = z.infer<typeof GenderSuffixRuleSchema>;

export const NounBrickSchema = z.object({
  segment: z.string().min(2),
  gloss: LocalizedTextSchema,
  genderIfNoun: GrammaticalGenderSchema.optional(),
});
export type NounBrick = z.infer<typeof NounBrickSchema>;

export const NounEntrySchema = z.object({
  id: z.string().regex(/^lex_n_[a-z0-9_]+$/),
  article: z.enum(["der", "die", "das"]),
  gender: GrammaticalGenderSchema,
  noun: z.string().min(2),
  syllables: z.string().min(2),
  plural: z.string().min(1),
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  suffixRuleId: z.string().optional(),
  bricks: z.array(NounBrickSchema).min(1),
  meaning: LocalizedTextSchema,
  falseFriendAlert: LocalizedTextSchema.optional(),
  berlinExample: z.object({
    de: z.string().min(5),
    translation: LocalizedTextSchema,
  }),
});
export type NounEntry = z.infer<typeof NounEntrySchema>;

export const CornelsenTopicSchema = z.object({
  id: z.string().regex(/^corn_[a-z0-9_]+$/),
  volume: z.enum(["A1-B1", "B2-C1"]),
  chapterCode: z.string().min(1),
  cefr: CefrLevelSchema,
  titleDe: z.string().min(3),
  label: LocalizedTextSchema,
});
export type CornelsenTopic = z.infer<typeof CornelsenTopicSchema>;

export const BerlinDialogueLineSchema = z.object({
  speaker: z.string().min(1),
  clearDe: z.string().min(3),
  streetDe: z.string().min(3),
  streetNote: LocalizedTextSchema.optional(),
  translation: LocalizedTextSchema,
  v2Token: z.string().optional(),
  closingToken: z.string().optional(),
});

export const BerlinDialogueSchema = z.object({
  id: z.string().regex(/^dlg_berlin_[a-z0-9_]+$/),
  cefr: CefrLevelSchema,
  district: z.string().min(2),
  title: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
  lines: z.array(BerlinDialogueLineSchema).min(3),
});
export type BerlinDialogue = z.infer<typeof BerlinDialogueSchema>;
