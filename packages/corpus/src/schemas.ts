import { z } from "zod";

export const CefrLevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1"]);
export type CefrLevel = z.infer<typeof CefrLevelSchema>;
export const CEFR_LEVELS: readonly CefrLevel[] = CefrLevelSchema.options;

export const LocalizedTextSchema = z.object({
  fr: z.string().min(1),
  en: z.string().min(1),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const PartialLocalizedTextSchema = z.object({
  fr: z.string().min(1).optional(),
  en: z.string().min(1).optional(),
});
export type PartialLocalizedText = z.infer<typeof PartialLocalizedTextSchema>;

export const SeparabilitySchema = z.enum(["SEPARABLE", "INSEPARABLE", "DUAL_STRESS"]);
export type Separability = z.infer<typeof SeparabilitySchema>;

export const VowelLengthSchema = z.enum(["LONG", "SHORT", "DIPHTHONG"]);
export type VowelLength = z.infer<typeof VowelLengthSchema>;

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
  syllablesWithLength: z.string().min(3),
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
  phonetics: LocalizedTextSchema,
  l1PhoneticsTip: LocalizedTextSchema,
  l1Bridge: LocalizedTextSchema,
  natural: LocalizedTextSchema,
  literal: LocalizedTextSchema,
  spokenRegisterNote: LocalizedTextSchema,
  falseFriendAlert: PartialLocalizedTextSchema.optional(),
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
  syllablesWithLength: z.string().min(3),
  vowelLengthHint: VowelLengthSchema,
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  presentIch: z.string().min(2).optional(),
  presentDuStem: z.string().min(2),
  presentErForm: z.string().min(2),
  praeteritumIch: z.string().min(2),
  partizipII: z.string().min(3),
  auxiliary: z.enum(["hat", "ist"]),
  phonetics: LocalizedTextSchema,
  l1PhoneticsTip: LocalizedTextSchema,
  l1Bridge: LocalizedTextSchema,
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
export const GRAMMATICAL_GENDERS: readonly GrammaticalGender[] = GrammaticalGenderSchema.options;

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
  syllablesWithLength: z.string().min(2),
  plural: z.string().min(1),
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  suffixRuleId: z.string().optional(),
  bricks: z.array(NounBrickSchema).min(1),
  meaning: LocalizedTextSchema,
  l1Bridge: LocalizedTextSchema.optional(),
  falseFriendAlert: PartialLocalizedTextSchema.optional(),
  berlinExample: z.object({
    de: z.string().min(5),
    translation: LocalizedTextSchema,
  }),
});
export type NounEntry = z.infer<typeof NounEntrySchema>;

export const AdjectiveEntrySchema = z.object({
  id: z.string().regex(/^lex_adj_[a-z0-9_]+$/),
  lemma: z.string().min(2),
  syllables: z.string().min(2),
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  meaning: LocalizedTextSchema,
  antonym: z.string().optional(),
  l1Bridge: LocalizedTextSchema.optional(),
  falseFriendAlert: PartialLocalizedTextSchema.optional(),
  berlinExample: z.object({
    de: z.string().min(5),
    translation: LocalizedTextSchema,
  }),
});
export type AdjectiveEntry = z.infer<typeof AdjectiveEntrySchema>;

export const CornelsenTopicSchema = z.object({
  id: z.string().regex(/^corn_[a-z0-9_]+$/),
  volume: z.enum(["A1-B1", "B2-C1"]),
  chapterCode: z.string().min(1),
  shortTitle: LocalizedTextSchema,
  cefr: CefrLevelSchema,
  titleDe: z.string().min(3),
  label: LocalizedTextSchema,
  targetView: z.enum(["TREE", "NOUNS", "CASES"]),
});
export type CornelsenTopic = z.infer<typeof CornelsenTopicSchema>;

export const BerlinDialogueLineSchema = z.object({
  speaker: z.string().min(1),
  clearDe: z.string().min(3),
  streetDe: z.string().min(3),
  streetNote: LocalizedTextSchema.optional(),
  translation: LocalizedTextSchema,
  streetTranslation: LocalizedTextSchema.optional(),
  v2Token: z.string().optional(),
  closingToken: z.string().optional(),
});
export type BerlinDialogueLine = z.infer<typeof BerlinDialogueLineSchema>;

export const BerlinDialogueSchema = z.object({
  id: z.string().regex(/^dlg_berlin_[a-z0-9_]+$/),
  cefr: CefrLevelSchema,
  district: z.string().min(2),
  title: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
  lines: z.array(BerlinDialogueLineSchema).min(3),
});
export type BerlinDialogue = z.infer<typeof BerlinDialogueSchema>;

export const SpatialPrepositionPairSchema = z.object({
  id: z.string().regex(/^prep_[a-z0-9_]+$/),
  preposition: z.string().min(2),
  spatialLabel: LocalizedTextSchema,
  wohinExample: z.object({
    verb: LocalizedTextSchema,
    de: z.string().min(5),
    casePin: z.literal("AKK (-n / das / die)"),
    translation: LocalizedTextSchema,
  }),
  woExample: z.object({
    verb: LocalizedTextSchema,
    de: z.string().min(5),
    casePin: z.literal("DAT (-m / -r)"),
    translation: LocalizedTextSchema,
  }),
});
export type SpatialPrepositionPair = z.infer<typeof SpatialPrepositionPairSchema>;

export const FixedCasePrepositionGroupSchema = z.object({
  id: z.string().regex(/^prep_grp_[a-z0-9_]+$/),
  governedCase: z.enum(["AKKUSATIV", "DATIV", "GENITIV"]),
  cefr: CefrLevelSchema,
  title: LocalizedTextSchema,
  prepositions: z.array(z.string().min(2)).min(3),
  exampleDe: z.string().min(5),
  translation: LocalizedTextSchema,
});
export type FixedCasePrepositionGroup = z.infer<typeof FixedCasePrepositionGroupSchema>;

export const ConnectorMagnetSchema = z.object({
  id: z.string().regex(/^conn_[a-z0-9_]+$/),
  groupName: LocalizedTextSchema,
  positionRule: z.enum(["POS_0_PASS", "END_VERB_MAGNET", "POS_1_INVERTER"]),
  cefr: CefrLevelSchema,
  connectors: z.array(z.string().min(2)).min(3),
  visualFormula: LocalizedTextSchema,
  exampleDe: z.string().min(5),
  translation: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
});
export type ConnectorMagnet = z.infer<typeof ConnectorMagnetSchema>;

export const FunctionalVerbCollocationSchema = z.object({
  id: z.string().regex(/^fvg_[a-z0-9_]+$/),
  cefr: z.enum(["B1", "B2", "C1"]),
  chunk: z.string().min(3),
  syllables: z.string().min(3),
  plainVerbEquivalent: z.string().min(3),
  valency: z.string().min(1),
  meaning: LocalizedTextSchema,
  exampleDe: z.string().min(5),
  translation: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
});
export type FunctionalVerbCollocation = z.infer<typeof FunctionalVerbCollocationSchema>;

export const VanPattenItemSchema = z.object({
  id: z.string().regex(/^vp_[a-z0-9_]+$/),
  cefr: CefrLevelSchema,
  germanSentence: z.string().min(5),
  highlightedCue: z.string().min(2),
  question: LocalizedTextSchema,
  correctOptionIndex: z.union([z.literal(0), z.literal(1)]),
  options: z.tuple([LocalizedTextSchema, LocalizedTextSchema]),
  explanation: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
});
export type VanPattenItem = z.infer<typeof VanPattenItemSchema>;

export const FluencySequenceSchema = z.object({
  id: z.string().regex(/^shd_[a-z0-9_]+$/),
  cefr: CefrLevelSchema,
  requiredLexemeIds: z.array(z.string()),
  syllableWords: z.array(z.string().min(1)).min(3),
  plain: z.string().min(5),
  translation: LocalizedTextSchema,
});
export type FluencySequence = z.infer<typeof FluencySequenceSchema>;

export const FoundationCategorySchema = z.enum([
  "PRONOUNS",
  "CORE_VERBS",
  "MODAL_VERBS",
  "QUESTIONS",
  "NEGATION_GLUE",
  "TIME_NUMBERS",
  "DAILY_SURVIVAL",
]);
export type FoundationCategory = z.infer<typeof FoundationCategorySchema>;

export const FoundationLexemeSchema = z.object({
  id: z.string().regex(/^fnd_[a-z0-9_]+$/),
  category: FoundationCategorySchema,
  cefr: CefrLevelSchema,
  frequencyRank: z.number().int().min(1),
  german: z.string().min(1),
  syllables: z.string().min(1),
  phonetics: LocalizedTextSchema,
  meaning: LocalizedTextSchema,
  l1Bridge: LocalizedTextSchema,
  exampleDe: z.string().min(4),
  exampleTranslation: LocalizedTextSchema,
  cornelsenTopicId: z.string(),
});
export type FoundationLexeme = z.infer<typeof FoundationLexemeSchema>;

export const ScobaWidgetKindSchema = z.enum([
  "SOUND_BOARD",
  "POSTURE_PROPULSION",
  "SVO_GENDER_NEGATION",
  "SATZKLAMMER_4WAY",
  "CASE_ROLES_SPACE",
  "V2_SLOT_MOVER",
  "MONOFLEXION_RELAY",
  "CONNECTOR_MAGNETS",
]);
export type ScobaWidgetKind = z.infer<typeof ScobaWidgetKindSchema>;

export const GrammarTableRowSchema = z.object({
  cells: z.array(LocalizedTextSchema).min(2).max(5),
  audioDe: z.string().min(1).optional(),
});
export type GrammarTableRow = z.infer<typeof GrammarTableRowSchema>;

export const GrammarReferenceTableSchema = z.object({
  id: z.string().regex(/^tbl_[a-z0-9_]+$/),
  title: LocalizedTextSchema,
  caption: LocalizedTextSchema.optional(),
  headers: z.array(LocalizedTextSchema).min(2).max(5),
  rows: z.array(GrammarTableRowSchema).min(3),
});
export type GrammarReferenceTable = z.infer<typeof GrammarReferenceTableSchema>;

export const SlotChoiceSchema = z.object({
  id: z.string().min(1),
  visualCue: z.string().min(1),
  germanChunk: z.string().min(1),
  roleNote: LocalizedTextSchema,
});
export type SlotChoice = z.infer<typeof SlotChoiceSchema>;

export const SlotFrameGeneratorSchema = z.object({
  title: LocalizedTextSchema,
  instruction: LocalizedTextSchema,
  slotALabel: LocalizedTextSchema,
  slotAChoices: z.array(SlotChoiceSchema).min(2),
  slotBLabel: LocalizedTextSchema,
  slotBChoices: z.array(SlotChoiceSchema).min(2),
  slotCLabel: LocalizedTextSchema,
  slotCChoices: z.array(SlotChoiceSchema).min(2),
});
export type SlotFrameGenerator = z.infer<typeof SlotFrameGeneratorSchema>;

export const GrammarMicroCheckSchema = z.object({
  id: z.string().regex(/^chk_[a-z0-9_]+$/),
  prompt: LocalizedTextSchema,
  sentenceBefore: z.string(),
  sentenceAfter: z.string(),
  options: z.tuple([z.string().min(1), z.string().min(1)]),
  correctOptionIndex: z.union([z.literal(0), z.literal(1)]),
  explanation: LocalizedTextSchema,
});
export type GrammarMicroCheck = z.infer<typeof GrammarMicroCheckSchema>;

export const GrammarTheoryModuleSchema = z.object({
  id: z.string().regex(/^mod_[a-z0-9_]+$/),
  order: z.number().int().min(1),
  track: z.enum(["FOUNDATION_A1_A2", "EXTENSION_B1_C1"]),
  cefr: CefrLevelSchema,
  scienceTag: LocalizedTextSchema,
  cornelsenRef: z.string().min(3),
  linkedCornelsenTopicIds: z.array(z.string()).min(1),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  nativeLensComparison: z.object({
    l1Habit: LocalizedTextSchema,
    germanIntuition: LocalizedTextSchema,
  }),
  whyItWorksL1: LocalizedTextSchema,
  keyTakeaways: z.array(LocalizedTextSchema).min(3),
  scobaKind: ScobaWidgetKindSchema,
  slotGenerator: SlotFrameGeneratorSchema,
  referenceTables: z.array(GrammarReferenceTableSchema).min(2),
  realExceptions: z.array(LocalizedTextSchema).min(2),
  safeToIgnoreNow: z.array(LocalizedTextSchema).min(2),
  microChecks: z.array(GrammarMicroCheckSchema).min(3),
});
export type GrammarTheoryModule = z.infer<typeof GrammarTheoryModuleSchema>;

export const CourseSpiralStageSchema = z.enum(["STAGE_A1_1", "STAGE_A1_2", "STAGE_A2", "STAGE_B1"]);
export type CourseSpiralStage = z.infer<typeof CourseSpiralStageSchema>;

export const UnitSpiralDialogueLineSchema = z.object({
  speaker: z.string().min(1),
  german: z.string().min(2),
  translation: LocalizedTextSchema,
});
export type UnitSpiralDialogueLine = z.infer<typeof UnitSpiralDialogueLineSchema>;

export const UnitSpiralDialogueSchema = z.object({
  location: z.string().min(2),
  title: LocalizedTextSchema,
  lines: z.array(UnitSpiralDialogueLineSchema).min(4).max(6),
});
export type UnitSpiralDialogue = z.infer<typeof UnitSpiralDialogueSchema>;

export const UnitComprehensionQuestionSchema = z.object({
  id: z.string().regex(/^ucmp_[a-z0-9_]+$/),
  questionDe: z.string().min(4),
  questionTranslation: LocalizedTextSchema,
  optionsDe: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  explanation: LocalizedTextSchema,
});
export type UnitComprehensionQuestion = z.infer<typeof UnitComprehensionQuestionSchema>;

export const UnitDistractorAssemblySchema = z.object({
  id: z.string().regex(/^uasm_[a-z0-9_]+$/),
  interlocutorDe: z.string().min(3),
  interlocutorTranslation: LocalizedTextSchema,
  situationIcons: z.array(z.string().min(1)).min(1).max(4),
  replyIntent: LocalizedTextSchema,
  targetTokens: z.array(z.string().min(1)).min(3),
  distractorTokens: z.array(z.string().min(1)).min(2).max(4),
  punctuation: z.enum([".", "?", "!"]),
  targetGerman: z.string().min(4),
  focusLexemeId: z.string().min(3),
  coachingHint: LocalizedTextSchema,
});
export type UnitDistractorAssembly = z.infer<typeof UnitDistractorAssemblySchema>;

export const UnitActiveRecallSchema = z.object({
  id: z.string().regex(/^urec_[a-z0-9_]+$/),
  interlocutorDe: z.string().min(3).optional(),
  cuePrompt: LocalizedTextSchema,
  clozeTemplateDe: z.string().includes("___"),
  expectedAnswerDe: z.string().min(1),
  acceptedVariantsDe: z.array(z.string().min(1)).optional(),
  fullSentenceDe: z.string().min(4),
  focusLexemeId: z.string().min(3),
  explanation: LocalizedTextSchema,
});
export type UnitActiveRecall = z.infer<typeof UnitActiveRecallSchema>;

export const CourseUnitSchema = z.object({
  id: z.string().regex(/^unit_[0-9]{2}_[a-z0-9_]+$/),
  unitNumber: z.number().int().min(1).max(20),
  spiralStage: CourseSpiralStageSchema,
  track: z.enum(["FOUNDATION_A1_A2", "EXTENSION_B1_B2"]),
  cefr: CefrLevelSchema,
  estimatedMinutes: z.number().int().min(8).max(25),
  cornelsenRef: z.string().min(3),
  oneRuleSummary: LocalizedTextSchema,
  recycledUnitNumbers: z.array(z.number().int().min(1).max(20)),
  recycledRatioPercent: z.number().int().min(0).max(95),
  title: LocalizedTextSchema,
  goal: LocalizedTextSchema,
  grammarModuleId: z.string().regex(/^mod_[a-z0-9_]+$/),
  unitCoachTip: LocalizedTextSchema,
  essentialLexemeIds: z.array(z.string()).min(5).max(8),
  dialogueId: z
    .string()
    .regex(/^dlg_berlin_[a-z0-9_]+$/)
    .optional(),
  recommendedRootId: z
    .string()
    .regex(/^root_v_[a-z0-9_]+$/)
    .optional(),
  unitDialogue: UnitSpiralDialogueSchema,
  comprehensionChecks: z.tuple([UnitComprehensionQuestionSchema, UnitComprehensionQuestionSchema]),
  assemblyExercises: z.array(UnitDistractorAssemblySchema).min(3),
  recallExercises: z.array(UnitActiveRecallSchema).min(3),
});
export type CourseUnit = z.infer<typeof CourseUnitSchema>;
