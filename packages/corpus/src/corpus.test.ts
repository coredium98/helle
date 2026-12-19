import { describe, expect, it } from "vitest";
import {
  ADJECTIVE_ENTRIES,
  AdjectiveEntrySchema,
  ALL_DERIVED_VERBS,
  BERLIN_DIALOGUES,
  BerlinDialogueSchema,
  CONNECTOR_MAGNETS,
  ConnectorMagnetSchema,
  CORNELSEN_TOPICS,
  CornelsenTopicSchema,
  COURSE_SPIRAL_STAGES,
  COURSE_UNITS,
  CourseUnitSchema,
  conjugateDerivedVerb,
  DERIVED_VERB_BY_ID,
  DIALOGUE_BY_ID,
  FIXED_CASE_PREPOSITIONS,
  FixedCasePrepositionGroupSchema,
  FLUENCY_STARTER_SEQUENCES,
  FluencySequenceSchema,
  formatPartizipWithGeWedge,
  formatPresentDuForm,
  FOUNDATION_LEXEMES,
  FoundationLexemeSchema,
  FUNCTIONAL_COLLOCATIONS,
  FunctionalVerbCollocationSchema,
  GENDER_SUFFIX_RULES,
  GenderSuffixRuleSchema,
  GRAMMAR_MODULE_BY_ID,
  GRAMMAR_THEORY_MODULES,
  GrammarTheoryModuleSchema,
  LEGACY_COURSE_UNIT_ID_MAP,
  LEXEME_KIND_BY_ID,
  normalizeCourseUnitId,
  NOUN_ENTRIES,
  NounEntrySchema,
  PREFIX_ENTRIES,
  PrefixEntrySchema,
  searchCorpus,
  SPATIAL_PREPOSITIONS,
  SpatialPrepositionPairSchema,
  VANPATTEN_ITEMS,
  VanPattenItemSchema,
  VERB_CATEGORIES,
  VERB_ROOT_BY_ID,
  VERB_ROOTS,
  VerbCategorySchema,
  VerbRootSchema,
} from "./index";

describe("@helle/corpus linguistic integrity, French localization, and schema validation", () => {
  it("validates all 55 verb roots and 135 derived verbs with unique immutable IDs and genuine French clauses", () => {
    expect(VERB_ROOTS.length).toBe(55);
    expect(ALL_DERIVED_VERBS.length).toBe(135);
    const seenIds = new Set<string>();
    const forbiddenEnLeak = /\b(the|with|went|when|out-gone|Present Perfect|Present Tense)\b/i;

    for (const root of VERB_ROOTS) {
      const parsed = VerbRootSchema.parse(root);
      expect(seenIds.has(parsed.id)).toBe(false);
      seenIds.add(parsed.id);
      expect(parsed.spokenExplanation.fr).not.toMatch(forbiddenEnLeak);
      expect(parsed.spokenExplanation.en).not.toContain("**");

      for (const deriv of parsed.derivatives) {
        expect(seenIds.has(deriv.id)).toBe(false);
        seenIds.add(deriv.id);
        expect(deriv.spokenRegisterNote.fr).not.toMatch(forbiddenEnLeak);
        expect(deriv.spokenRegisterNote.en).not.toContain("**");

        // Ensure lowercase Bouma-preserving orthography on DUAL_STRESS entries
        if (deriv.separability === "DUAL_STRESS") {
          expect(deriv.syllables).toBe(deriv.syllables.toLowerCase());
        }

        for (const kind of ["hauptsatz", "perfekt", "nebensatz"] as const) {
          const cl = deriv.clauses[kind];
          expect(cl.natural.fr).not.toBe(cl.natural.en);
          expect(cl.natural.fr).not.toMatch(forbiddenEnLeak);
          expect(cl.literal.fr).not.toMatch(forbiddenEnLeak);

          // Verify v2Token and closingToken appear verbatim in germanPlain
          expect(cl.germanPlain.toLowerCase()).toContain(cl.v2Token.toLowerCase());
          if (cl.closingToken.length > 0) {
            expect(cl.germanPlain.toLowerCase()).toContain(cl.closingToken.toLowerCase());
          }
        }
      }
    }
  });

  it("confirms all 10 legacy grammar and conjugation bugs are fixed", () => {
    expect(DERIVED_VERB_BY_ID.get("lex_v_einrichten_01")?.partizipII).toBe("eingerichtet");
    expect(DERIVED_VERB_BY_ID.get("lex_v_berichten_01")?.partizipII).toBe("berichtet");
    expect(DERIVED_VERB_BY_ID.get("lex_v_vorbeischauen_01")?.auxiliary).toBe("hat");
    expect(DERIVED_VERB_BY_ID.get("lex_v_vorbeischauen_01")?.spokenRegisterNote.en).not.toContain(
      "Er ist gestern vorbeigeschaut",
    );
    expect(DERIVED_VERB_BY_ID.get("lex_v_ergeben_01")?.clauses.perfekt.germanPlain).toContain(
      "ergeben",
    );
    expect(DERIVED_VERB_BY_ID.get("lex_v_einschlafen_01")?.valency).toBe("intransitiv");
    expect(DERIVED_VERB_BY_ID.get("lex_v_anhaengen_01")?.praeteritumRoot).toBe("hängte");
    expect(DERIVED_VERB_BY_ID.get("lex_v_ausdrucken_01")?.rootId).toBe("root_v_drucken");

    // Verify schließen du-form is schließt (never weißt!) and wissen ich-form is weiß
    const schliessen = VERB_ROOT_BY_ID.get("root_v_schliessen");
    const wissen = VERB_ROOT_BY_ID.get("root_v_wissen");
    expect(schliessen).toBeDefined();
    expect(wissen).toBeDefined();
    expect(formatPresentDuForm(schliessen ? schliessen.presentDuStem : "")).toBe("schließt");
    expect(formatPresentDuForm(wissen ? wissen.presentDuStem : "")).toBe("weißt");

    if (wissen) {
      const mitwissenRows = conjugateDerivedVerb(
        {
          root: wissen.root,
          presentIch: wissen.presentIch,
          presentDuStem: wissen.presentDuStem,
          presentErForm: wissen.presentErForm,
          praeteritumIch: wissen.praeteritumIch,
        },
        "mit-",
        "SEPARABLE",
      );
      expect(mitwissenRows.find((r) => r.person === "ich")?.praesens).toBe("ich weiß mit");
    }

    // Verify -ge- wedge only splits separable verbs, never inseparable ergeben
    expect(formatPartizipWithGeWedge("angekommen", "SEPARABLE", "an-")).toBe("an·[ge]·kommen");
    expect(formatPartizipWithGeWedge("ergeben", "INSEPARABLE", "er-")).toBe("ergeben");
  });

  it("validates all 9 Wechselpräpositionen, nouns, adjectives, FVG, VanPatten, and Cornelsen schemas", () => {
    expect(SPATIAL_PREPOSITIONS.length).toBe(9);
    PREFIX_ENTRIES.forEach((p) => PrefixEntrySchema.parse(p));
    GENDER_SUFFIX_RULES.forEach((s) => GenderSuffixRuleSchema.parse(s));
    NOUN_ENTRIES.forEach((n) => NounEntrySchema.parse(n));
    ADJECTIVE_ENTRIES.forEach((a) => AdjectiveEntrySchema.parse(a));
    SPATIAL_PREPOSITIONS.forEach((sp) => SpatialPrepositionPairSchema.parse(sp));
    FIXED_CASE_PREPOSITIONS.forEach((fp) => FixedCasePrepositionGroupSchema.parse(fp));
    CONNECTOR_MAGNETS.forEach((cm) => ConnectorMagnetSchema.parse(cm));
    FUNCTIONAL_COLLOCATIONS.forEach((fvg) => FunctionalVerbCollocationSchema.parse(fvg));
    VANPATTEN_ITEMS.forEach((vp) => VanPattenItemSchema.parse(vp));
    BERLIN_DIALOGUES.forEach((d) => BerlinDialogueSchema.parse(d));
    CORNELSEN_TOPICS.forEach((c) => CornelsenTopicSchema.parse(c));
    VERB_CATEGORIES.forEach((cat) => VerbCategorySchema.parse(cat));
    FLUENCY_STARTER_SEQUENCES.forEach((seq) => FluencySequenceSchema.parse(seq));
  });

  it("distinguishes Québécois French (fr-CA) vs American English (en-US) pedagogical lenses, false friends, and street registers", () => {
    for (const root of VERB_ROOTS) {
      expect(root.l1Bridge.fr).not.toBe(root.l1Bridge.en);
      expect(root.l1PhoneticsTip.fr).not.toBe(root.l1PhoneticsTip.en);
    }

    // English-only false friends must NOT trigger false-friend alerts in Québécois French mode
    const bekommen = DERIVED_VERB_BY_ID.get("lex_v_bekommen_01");
    expect(bekommen?.falseFriendAlert?.en).toContain("become");
    expect(bekommen?.falseFriendAlert?.fr).toBeUndefined();

    const aktuell = ADJECTIVE_ENTRIES.find((a) => a.id === "lex_adj_aktuell_01");
    expect(aktuell?.falseFriendAlert?.en).toContain("actual");
    expect(aktuell?.falseFriendAlert?.fr).toBeUndefined();

    // Franco-Québécois specific traps must trigger in fr-CA without polluting en-US
    const anrufen = DERIVED_VERB_BY_ID.get("lex_v_anrufen_01");
    expect(anrufen?.falseFriendAlert?.fr).toContain("Accusatif");
    expect(anrufen?.falseFriendAlert?.en).toBeUndefined();

    const schluessel = NOUN_ENTRIES.find((n) => n.id === "lex_n_schluessel_01");
    expect(schluessel?.falseFriendAlert?.fr).toContain("masculin");
    expect(schluessel?.falseFriendAlert?.en).toBeUndefined();

    // Spoken Berlin street lines carry distinct spoken Québécois vs casual US English translations
    for (const dlg of BERLIN_DIALOGUES) {
      for (const line of dlg.lines) {
        expect(line.streetTranslation?.fr).toBeDefined();
        expect(line.streetTranslation?.en).toBeDefined();
        expect(line.streetTranslation?.fr).not.toBe(line.translation.fr);
      }
    }
  });

  it("validates 61+ everyday A1-B1 foundations, 7 complete concept chapters, 20 spiral Grammatik aktiv units, and mechanical anti-spoiler rules", () => {
    expect(FOUNDATION_LEXEMES.length).toBeGreaterThanOrEqual(61);
    expect(GRAMMAR_THEORY_MODULES.length).toBe(7);
    expect(COURSE_UNITS.length).toBe(20);
    expect(COURSE_SPIRAL_STAGES).toEqual(["STAGE_A1_1", "STAGE_A1_2", "STAGE_A2", "STAGE_B1"]);

    const fndIds = new Set<string>();
    for (const fnd of FOUNDATION_LEXEMES) {
      const parsed = FoundationLexemeSchema.parse(fnd);
      expect(fndIds.has(parsed.id)).toBe(false);
      fndIds.add(parsed.id);
      expect(parsed.l1Bridge.fr).not.toBe(parsed.l1Bridge.en);
    }

    let totalReferenceTables = 0;
    for (const mod of GRAMMAR_THEORY_MODULES) {
      const parsed = GrammarTheoryModuleSchema.parse(mod);
      expect(parsed.whyItWorksL1.fr).not.toBe(parsed.whyItWorksL1.en);
      expect(parsed.nativeLensComparison.germanIntuition.fr).not.toBe(
        parsed.nativeLensComparison.germanIntuition.en,
      );
      expect(parsed.slotGenerator.slotAChoices.length).toBeGreaterThanOrEqual(2);
      expect(parsed.slotGenerator.slotBChoices.length).toBeGreaterThanOrEqual(2);
      expect(parsed.referenceTables.length).toBeGreaterThanOrEqual(2);
      expect(parsed.realExceptions.length).toBeGreaterThanOrEqual(2);
      expect(parsed.safeToIgnoreNow.length).toBeGreaterThanOrEqual(2);
      totalReferenceTables += parsed.referenceTables.length;
    }
    expect(totalReferenceTables).toBeGreaterThanOrEqual(20);
    expect(searchCorpus("anrufen", "fr")[0]?.id).toBe("lex_v_anrufen_01");
    expect(searchCorpus("abschließen", "fr")[0]?.id).toBe("lex_v_abschliessen_01");

    expect(COURSE_UNITS.filter((u) => u.spiralStage === "STAGE_A1_1").length).toBe(6);
    expect(COURSE_UNITS.filter((u) => u.spiralStage === "STAGE_A1_2").length).toBe(6);
    expect(COURSE_UNITS.filter((u) => u.spiralStage === "STAGE_A2").length).toBe(4);
    expect(COURSE_UNITS.filter((u) => u.spiralStage === "STAGE_B1").length).toBe(4);

    // Verify lossless legacy v1.0-v1.8 unit ID migration map
    for (const [legacyId, mappedId] of Object.entries(LEGACY_COURSE_UNIT_ID_MAP)) {
      expect(normalizeCourseUnitId(legacyId)).toBe(mappedId);
      expect(COURSE_UNITS.some((u) => u.id === mappedId)).toBe(true);
    }

    const forbiddenCapitalizedSentenceStarters = new Set([
      "Ich",
      "Du",
      "Er",
      "Es",
      "Wir",
      "Ihr",
      "Mein",
      "Meine",
      "Meinen",
      "Dein",
      "Deine",
      "Bin",
      "Bist",
      "Ist",
      "Sind",
      "Habe",
      "Hast",
      "Hat",
      "Haben",
      "Heute",
      "Morgen",
      "Gestern",
      "Jetzt",
      "Hier",
      "Ja",
      "Nein",
      "Entschuldigung",
      "Wie",
      "Wann",
      "Wo",
      "Woher",
      "Wohin",
      "Warum",
      "Darf",
      "Kann",
      "Kannst",
      "Können",
      "Könnten",
      "Muss",
      "Gehen",
      "Fahren",
      "Fährst",
      "Sprechen",
      "Sprichst",
      "Wissen",
      "Am",
      "Um",
      "Auf",
      "In",
      "Der",
      "Die",
      "Das",
      "Ein",
      "Eine",
      "Einen",
      "Kein",
      "Keine",
    ]);

    const seenUnitIds = new Set<string>();
    const seenExerciseIds = new Set<string>();

    COURSE_UNITS.forEach((unit, idx) => {
      const parsed = CourseUnitSchema.parse(unit);
      expect(parsed.unitNumber).toBe(idx + 1);
      expect(seenUnitIds.has(parsed.id)).toBe(false);
      seenUnitIds.add(parsed.id);

      expect(GRAMMAR_MODULE_BY_ID.has(parsed.grammarModuleId)).toBe(true);
      if (parsed.dialogueId) {
        expect(DIALOGUE_BY_ID.has(parsed.dialogueId)).toBe(true);
      }
      if (parsed.recommendedRootId) {
        expect(VERB_ROOT_BY_ID.has(parsed.recommendedRootId)).toBe(true);
      }
      if (parsed.unitNumber === 1) {
        expect(parsed.recycledRatioPercent).toBe(0);
      } else {
        expect(parsed.recycledRatioPercent).toBeGreaterThanOrEqual(80);
        expect(parsed.recycledUnitNumbers.length).toBeGreaterThanOrEqual(1);
        for (const prevNum of parsed.recycledUnitNumbers) {
          expect(prevNum).toBeLessThan(parsed.unitNumber);
        }
      }

      for (const lexId of parsed.essentialLexemeIds) {
        expect(LEXEME_KIND_BY_ID.has(lexId)).toBe(true);
      }

      // Stage 1 comprehension checks
      for (const cmp of parsed.comprehensionChecks) {
        expect(seenExerciseIds.has(cmp.id)).toBe(false);
        seenExerciseIds.add(cmp.id);
      }

      // Stage 2 mechanical anti-spoiler audit on distractor assembly exercises
      for (const ex of parsed.assemblyExercises) {
        expect(seenExerciseIds.has(ex.id)).toBe(false);
        seenExerciseIds.add(ex.id);
        expect(LEXEME_KIND_BY_ID.has(ex.focusLexemeId)).toBe(true);

        for (const icon of ex.situationIcons) {
          expect(icon).not.toContain("·");
          expect(icon).not.toMatch(/\b(der|die|das|ein|eine|einen|dem)\s+[A-ZÄÖÜ]/);
        }

        for (const tok of [...ex.targetTokens, ...ex.distractorTokens]) {
          expect(tok.includes(" ")).toBe(false);
          expect(/^[.,!?;:]|[.,!?;:]$/.test(tok)).toBe(false);
          expect(forbiddenCapitalizedSentenceStarters.has(tok)).toBe(false);
        }

        const joinedRaw = ex.targetTokens.join(" ");
        const expectedPlain =
          joinedRaw.charAt(0).toUpperCase() + joinedRaw.slice(1) + ex.punctuation;
        expect(ex.targetGerman.replace(/,/g, "")).toBe(expectedPlain);
      }

      // Stage 3 blank-slate memory recall integrity
      for (const rec of parsed.recallExercises) {
        expect(seenExerciseIds.has(rec.id)).toBe(false);
        seenExerciseIds.add(rec.id);
        expect(LEXEME_KIND_BY_ID.has(rec.focusLexemeId)).toBe(true);
        expect(rec.clozeTemplateDe.replace("___", rec.expectedAnswerDe)).toBe(rec.fullSentenceDe);
      }
    });
  });
});
