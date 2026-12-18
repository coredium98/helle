import { describe, expect, it } from "vitest";
import { VERB_ROOTS } from "@helle/corpus";
import { formatSyllableDisplay, generateConstrainedBerlinScene } from "./index";

describe("@helle/platform offline i+1 scene composer and syllable formatting", () => {
  it("toggles morphological middle dots cleanly", () => {
    expect(formatSyllableDisplay("an·kom·men", true)).toBe("an·kom·men");
    expect(formatSyllableDisplay("an·kom·men", false)).toBe("ankommen");
  });

  it("composes a valid 95%-known Berlin micro-dialogue deterministically offline", async () => {
    const ankommen = VERB_ROOTS[0]!.derivatives[0]!;
    const scene = await generateConstrainedBerlinScene({
      targetVerb: ankommen,
      knownVerbIds: [ankommen.id],
      locale: "fr",
      preferOllama: false,
    });

    expect(scene.source).toBe("OFFLINE_COMPOSER");
    expect(scene.lines.length).toBe(3);
    expect(scene.lines[1]!.de).toBe(ankommen.clauses.hauptsatz.germanPlain);
  });
});
