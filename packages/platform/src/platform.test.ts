import { describe, expect, it } from "vitest";
import { DERIVED_VERB_BY_ID } from "@helle/corpus";
import { formatSyllableDisplay, generateConstrainedBerlinScene } from "./index";

describe("@helle/platform offline i+1 scene composer, vowel length, and syllable formatting", () => {
  it("toggles morphological middle dots and vowel-length macrons cleanly", () => {
    expect(formatSyllableDisplay("an·kom·men", true)).toBe("an·kom·men");
    expect(formatSyllableDisplay("an·kom·men", false)).toBe("ankommen");
    expect(
      formatSyllableDisplay("ab·fah·ren", {
        showDots: true,
        showVowelLength: true,
        syllablesWithLength: "ab·fāh·ren",
      }),
    ).toBe("ab·fāh·ren");
  });

  it("composes a valid >=95%-known localized Berlin micro-dialogue deterministically offline", async () => {
    const ankommen = DERIVED_VERB_BY_ID.get("lex_v_ankommen_01");
    expect(ankommen).toBeDefined();
    if (!ankommen) return;

    const sceneFr = await generateConstrainedBerlinScene({
      targetVerb: ankommen,
      knownVerbIds: [ankommen.id],
      locale: "fr",
      aiMode: "OFFLINE_COMPOSER",
    });

    expect(sceneFr.source).toBe("OFFLINE_COMPOSER");
    expect(sceneFr.knownCoveragePercent).toBeGreaterThanOrEqual(95);
    expect(sceneFr.lines.length).toBe(3);
    expect(sceneFr.lines[1]?.de).toBe(ankommen.clauses.hauptsatz.germanPlain);
    expect(sceneFr.lines[1]?.translation).toContain("arrive à Berlin");
  });
});
