import { describe, expect, it } from "vitest";
import { DERIVED_VERB_BY_ID } from "@helle/corpus";
import { UPDATE_STATUS_CODES } from "@helle/i18n";
import {
  checkForHelleUpdate,
  formatSyllableDisplay,
  generateConstrainedBerlinScene,
  isRemoteVersionNewer,
} from "./index";

describe("@helle/platform offline i+1 scene composer, vowel length, syllable formatting, and SemVer update alerts", () => {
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

  it("compares SemVer MAJOR.MINOR.PATCH versions and validates GitHub Releases responses with r.ok guards", async () => {
    expect(isRemoteVersionNewer("1.2.0", "v1.2.1")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v1.3.0")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v2.0.0")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v1.2.0")).toBe(false);
    expect(isRemoteVersionNewer("1.2.0", "v1.1.9")).toBe(false);

    const available = await checkForHelleUpdate({
      currentVersion: "1.2.0",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            tag_name: "v1.3.0",
            html_url: "https://github.com/coredium98/helle/releases/tag/v1.3.0",
            draft: false,
            prerelease: false,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
    });
    expect(available.status).toBe(UPDATE_STATUS_CODES.AVAILABLE);
    expect(available.latestVersion).toBe("1.3.0");

    const noReleaseYet = await checkForHelleUpdate({
      currentVersion: "1.2.0",
      fetchImpl: async () => new Response("Not Found", { status: 404 }),
    });
    expect(noReleaseYet.status).toBe(UPDATE_STATUS_CODES.UP_TO_DATE);

    const serverError = await checkForHelleUpdate({
      currentVersion: "1.2.0",
      fetchImpl: async () => new Response("Service Unavailable", { status: 503 }),
    });
    expect(serverError.status).toBe(UPDATE_STATUS_CODES.ERROR);
  });
});
