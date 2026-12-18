import { strToU8, zipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { inspectAndValidateApkgArchive, validateGermanNounGender } from "./index";

describe("@helle/importer-apkg gender guard and .wav media manifest extractor", () => {
  it("rejects wrong noun genders such as 'Der Adjektiv' and 'der Wohnung'", () => {
    const wrongCorpus = validateGermanNounGender("Der", "Adjektiv");
    expect(wrongCorpus.isValid).toBe(false);
    expect(wrongCorpus.code).toBe("GENDER_CORPUS_MISMATCH");
    expect(wrongCorpus.expectedArticle).toBe("das");

    const wrongSuffix = validateGermanNounGender("der", "Anmeldung");
    expect(wrongSuffix.isValid).toBe(false);
    expect(wrongSuffix.code).toBe("GENDER_SUFFIX_MISMATCH");
    expect(wrongSuffix.expectedArticle).toBe("die");

    const validNoun = validateGermanNounGender("das", "Brötchen");
    expect(validNoun.isValid).toBe(true);
  });

  it("unpacks an .apkg archive, indexes .wav media assets, and quarantines corrupted gender cards", () => {
    const notesContent = [
      "Der Adjektiv\tthe adjective",
      "die Meldebescheinigung [sound:de_meldebescheinigung.wav]\tregistration certificate",
      "das Bürgeramt\tcitizens office",
    ].join("\n");

    const archive = zipSync({
      "collection.anki21": strToU8(notesContent),
      media: strToU8(JSON.stringify({ "0": "de_meldebescheinigung.wav" })),
      "0": new Uint8Array([82, 73, 70, 70, 1, 2, 3, 4]),
    });

    const report = inspectAndValidateApkgArchive(archive);
    expect(report.collectionFormat).toBe("anki21");
    expect(report.acceptedCards.length).toBe(2);
    expect(report.rejectedGenderCards.length).toBe(1);
    expect(report.rejectedGenderCards[0]?.validation.expectedArticle).toBe("das");
    expect(report.audioAssets.length).toBe(1);
    expect(report.audioAssets[0]?.lemmaGuess).toBe("meldebescheinigung");
    expect(report.audioAssets[0]?.byteLength).toBe(8);
  });
});
