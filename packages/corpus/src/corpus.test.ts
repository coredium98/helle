import { describe, expect, it } from "vitest";
import {
  BERLIN_DIALOGUES,
  BerlinDialogueSchema,
  CORNELSEN_TOPICS,
  CornelsenTopicSchema,
  conjugateDerivedVerb,
  GENDER_SUFFIX_RULES,
  GenderSuffixRuleSchema,
  NOUN_ENTRIES,
  NounEntrySchema,
  PREFIX_ENTRIES,
  PrefixEntrySchema,
  VERB_CATEGORIES,
  VERB_ROOTS,
  VerbCategorySchema,
  VerbRootSchema,
} from "./index";

describe("@helle/corpus linguistic integrity and schema validation", () => {
  it("validates all 54 verb roots and 124+ derived verbs with immutable unique IDs", () => {
    expect(VERB_ROOTS.length).toBe(54);
    const seenIds = new Set<string>();

    for (const root of VERB_ROOTS) {
      const parsed = VerbRootSchema.parse(root);
      expect(seenIds.has(parsed.id)).toBe(false);
      seenIds.add(parsed.id);

      for (const deriv of parsed.derivatives) {
        expect(seenIds.has(deriv.id)).toBe(false);
        seenIds.add(deriv.id);
        expect(deriv.natural.fr.length).toBeGreaterThan(1);
        expect(deriv.natural.en.length).toBeGreaterThan(1);
      }
    }
  });

  it("confirms legacy grammar defects were sanitized", () => {
    const allDerivs = VERB_ROOTS.flatMap((r) => r.derivatives);
    const einrichten = allDerivs.find((d) => d.verb === "einrichten");
    const berichten = allDerivs.find((d) => d.verb === "berichten");
    const vorbeischauen = allDerivs.find((d) => d.verb === "vorbeischauen");
    const ausdrucken = allDerivs.find((d) => d.verb === "ausdrucken");

    expect(einrichten?.partizipII).toBe("eingerichtet");
    expect(berichten?.partizipII).toBe("berichtet");
    expect(vorbeischauen?.auxiliary).toBe("hat");
    expect(ausdrucken?.rootId).toBe("root_v_drucken");

    const adjektiv = NOUN_ENTRIES.find((n) => n.noun === "Adjektiv");
    expect(adjektiv?.article).toBe("das");
    expect(adjektiv?.gender).toBe("DAS");
  });

  it("conjugates separable and irregular stem-changing verbs accurately", () => {
    const fahren = VERB_ROOTS.find((r) => r.root === "fahren")!;
    const abfahren = conjugateDerivedVerb(
      {
        root: fahren.root,
        presentDuStem: fahren.presentDuStem,
        presentErForm: fahren.presentErForm,
        praeteritumIch: fahren.praeteritumIch,
      },
      "ab-",
      "SEPARABLE",
    );

    expect(abfahren.find((r) => r.person === "du")?.praesens).toBe("du fährst ab");
    expect(abfahren.find((r) => r.person === "du")?.praeteritum).toBe("du fuhrst ab");
    expect(abfahren.find((r) => r.person === "er/sie/es")?.praesens).toBe("er/sie/es fährt ab");
  });

  it("validates prefixes, nouns, Berlin dialogues, and Cornelsen A1-C1 index", () => {
    PREFIX_ENTRIES.forEach((p) => PrefixEntrySchema.parse(p));
    GENDER_SUFFIX_RULES.forEach((s) => GenderSuffixRuleSchema.parse(s));
    NOUN_ENTRIES.forEach((n) => NounEntrySchema.parse(n));
    BERLIN_DIALOGUES.forEach((d) => BerlinDialogueSchema.parse(d));
    CORNELSEN_TOPICS.forEach((c) => CornelsenTopicSchema.parse(c));
    VERB_CATEGORIES.forEach((cat) => VerbCategorySchema.parse(cat));

    const levels = new Set([
      ...VERB_ROOTS.flatMap((r) => r.derivatives.map((d) => d.cefr)),
      ...NOUN_ENTRIES.map((n) => n.cefr),
      ...BERLIN_DIALOGUES.map((d) => d.cefr),
    ]);
    expect([...levels].sort()).toEqual(["A1", "A2", "B1", "B2", "C1"]);
  });
});
