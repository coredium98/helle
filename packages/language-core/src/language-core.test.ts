import { describe, expect, it } from "vitest";
import { ANSWER_OUTCOME_CODES } from "@helle/i18n";
import {
  decodeTunisianArabiziDigits,
  formatTargetScriptWord,
  getOrthographyPlugin,
  getTargetLanguageDescriptor,
  highlightArabicRootClusters,
  MORPHOLOGY_ENGINE_CODES,
  SCRIPT_DIRECTION_CODES,
  TARGET_LANGUAGE_CODES,
} from "./index";

describe("@helle/language-core multilingual descriptors, RTL ligature safety, and Tunisian Arabic support", () => {
  it("configures German, French, and Tunisian/Standard Arabic descriptors with accurate direction and morphology models", () => {
    const de = getTargetLanguageDescriptor("de");
    const fr = getTargetLanguageDescriptor("fr");
    const ar = getTargetLanguageDescriptor("ar");

    expect(de.direction).toBe(SCRIPT_DIRECTION_CODES.LTR);
    expect(de.morphologyEngine).toBe(MORPHOLOGY_ENGINE_CODES.PREFIX_AND_STEM_BRACKET);

    expect(fr.direction).toBe(SCRIPT_DIRECTION_CODES.LTR);
    expect(fr.bcp47Primary).toBe("fr-CA");
    expect(fr.morphologyEngine).toBe(MORPHOLOGY_ENGINE_CODES.STEM_AND_REGISTER_CONJUGATION);

    expect(ar.direction).toBe(SCRIPT_DIRECTION_CODES.RTL);
    expect(ar.bcp47Primary).toBe("ar-TN");
    expect(ar.lineHeightRatio).toBeGreaterThanOrEqual(1.8);
    expect(ar.morphologyEngine).toBe(
      MORPHOLOGY_ENGINE_CODES.TRICONSONANTAL_ROOT_AND_TUNISIAN_DERJA,
    );
    expect(ar.tunisianBridge?.negationCircumfix.prefixArabic).toBe("ما");
    expect(ar.tunisianBridge?.negationCircumfix.suffixArabic).toBe("ش");
    expect(ar.tunisianBridge?.firstPersonMaghrebiFrame.examplePlural.phonetic).toBe("nefhmū");
  });

  it("never inserts ligature-breaking middle dots into Arabic words while preserving optional harakat", () => {
    const germanSegmented = formatTargetScriptWord({
      rawWord: "nach·den·ken",
      targetLanguage: TARGET_LANGUAGE_CODES.GERMAN,
      showSegmentation: true,
      showDiacritics: false,
    });
    expect(germanSegmented).toBe("nach·den·ken");

    const arabicWithAccidentalDots = "مَا·نَفْ·هَمْ·ش";
    const vocalizedArabic = formatTargetScriptWord({
      rawWord: arabicWithAccidentalDots,
      targetLanguage: TARGET_LANGUAGE_CODES.ARABIC,
      showSegmentation: true,
      showDiacritics: true,
    });
    expect(vocalizedArabic).not.toContain("·");
    expect(vocalizedArabic).toBe("مَانَفْهَمْش");

    const unvocalizedArabic = formatTargetScriptWord({
      rawWord: arabicWithAccidentalDots,
      targetLanguage: TARGET_LANGUAGE_CODES.ARABIC,
      showSegmentation: true,
      showDiacritics: false,
    });
    expect(unvocalizedArabic).toBe("مانفهمش");

    // Highlight k-t-b (ك ت ب) inside maktab (مَكْتَب) without breaking joined characters
    const spans = highlightArabicRootClusters("مَكْتَب", ["ك", "ت", "ب"], true);
    expect(spans.map((s) => s.text).join("")).toBe("مَكْتَب");
    expect(spans.filter((s) => s.isRootHighlight).length).toBe(3);
  });

  it("evaluates German, French, and Tunisian Arabic answers with language-appropriate dyslexia tolerance", () => {
    const frEval = getOrthographyPlugin("fr");
    expect(frEval.evaluate("ecole", "école").outcomeCode).toBe(
      ANSWER_OUTCOME_CODES.DIACRITIC_APPROXIMATION,
    );
    expect(frEval.evaluate("école", "école").outcomeCode).toBe(ANSWER_OUTCOME_CODES.EXACT_MATCH);

    const arEval = getOrthographyPlugin("ar");
    // Unvocalized Tunisian input "ما نعرفش" matches vocalized target "مَا نَعْرَفْش" as exact match
    expect(arEval.evaluate("ما نعرفش", "مَا نَعْرَفْش").outcomeCode).toBe(
      ANSWER_OUTCOME_CODES.EXACT_MATCH,
    );
    // Hamza seat difference "انا نفهم" vs "أَنَا نَفْهَم" accepted as diacritic approximation
    expect(arEval.evaluate("انا نفهم", "أَنَا نَفْهَم").isAccepted).toBe(true);
    // Emphatic consonant confusion "صباح" vs "سباح" detected gently
    expect(arEval.evaluate("سباح", "صَبَاح").outcomeCode).toBe(
      ANSWER_OUTCOME_CODES.SPELLING_TRANSPOSITION,
    );
    expect(decodeTunisianArabiziDigits("3يشك")).toBe("عيشك");
  });
});
