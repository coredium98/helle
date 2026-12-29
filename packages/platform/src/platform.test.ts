import http from "node:http";
import type { AddressInfo } from "node:net";
import { describe, expect, it } from "vitest";
import { DERIVED_VERB_BY_ID } from "@helle/corpus";
import { HELLE_RELEASES_URL, HOST_PLATFORM_CODES, UPDATE_STATUS_CODES } from "@helle/i18n";
import {
  checkForHelleUpdate,
  formatSyllableDisplay,
  generateConstrainedBerlinScene,
  isRemoteVersionNewer,
} from "./index";

describe("@helle/platform offline i+1 scene composer, vowel length, syllable formatting, and real HTTP SemVer update checks", () => {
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

  it("executes real TCP HTTP fetch requests for SemVer update detection, 404/503 status guards, URL origin pinning, and live GitHub Releases", async () => {
    expect(isRemoteVersionNewer("1.2.0", "v1.2.1")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v1.3.0")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v2.0.0")).toBe(true);
    expect(isRemoteVersionNewer("1.2.0", "v1.2.0")).toBe(false);
    expect(isRemoteVersionNewer("1.2.0", "v1.1.9")).toBe(false);

    const server = http.createServer((req, res) => {
      if (req.url === "/newer") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            tag_name: "v1.4.0",
            html_url: "https://github.com/coredium98/helle/releases/tag/v1.4.0",
            draft: false,
            prerelease: false,
          }),
        );
        return;
      }
      if (req.url === "/with-installers") {
        const downloadUrl = "https://github.com/coredium98/helle/releases/download/v1.4.0";
        const names = [
          "Helle-macOS-arm64.dmg",
          "Helle-macOS-arm64.zip",
          "Helle-Windows-x64-setup.exe",
          "Helle-Windows-x64.msi",
          "SHA256SUMS-macos.txt",
          "SHA256SUMS-windows.txt",
        ];
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            tag_name: "v1.4.0",
            html_url: "https://github.com/coredium98/helle/releases/tag/v1.4.0",
            draft: false,
            prerelease: false,
            assets: names.map((name) => ({
              name,
              browser_download_url: `${downloadUrl}/${name}`,
            })),
          }),
        );
        return;
      }
      if (req.url === "/untrusted-url") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            tag_name: "v1.4.0",
            html_url: "https://evil.example.com/helle.zip",
            draft: false,
            prerelease: false,
          }),
        );
        return;
      }
      if (req.url === "/missing") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
        return;
      }
      res.writeHead(503, { "Content-Type": "text/plain" });
      res.end("Service Unavailable");
    });

    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });

    try {
      const address = server.address() as AddressInfo;
      const baseUrl = `http://127.0.0.1:${address.port}`;

      const [available, untrusted, noReleaseYet, serverError] = await Promise.all([
        checkForHelleUpdate({ currentVersion: "1.3.0", apiUrl: `${baseUrl}/newer` }),
        checkForHelleUpdate({ currentVersion: "1.3.0", apiUrl: `${baseUrl}/untrusted-url` }),
        checkForHelleUpdate({ currentVersion: "1.3.0", apiUrl: `${baseUrl}/missing` }),
        checkForHelleUpdate({ currentVersion: "1.3.0", apiUrl: `${baseUrl}/unavailable` }),
      ]);

      expect(available.status).toBe(UPDATE_STATUS_CODES.AVAILABLE);
      expect(available.latestVersion).toBe("1.4.0");
      expect(available.releaseUrl).toBe("https://github.com/coredium98/helle/releases/tag/v1.4.0");

      expect(untrusted.status).toBe(UPDATE_STATUS_CODES.AVAILABLE);
      expect(untrusted.releaseUrl).toBe(HELLE_RELEASES_URL);

      const [macInstaller, windowsInstaller] = await Promise.all(
        [HOST_PLATFORM_CODES.MACOS, HOST_PLATFORM_CODES.WINDOWS].map((platform) =>
          checkForHelleUpdate({
            currentVersion: "1.3.0",
            apiUrl: `${baseUrl}/with-installers`,
            platform,
          }),
        ),
      );
      expect(macInstaller?.releaseUrl).toMatch(/\/v1\.4\.0\/Helle-macOS-arm64\.dmg$/);
      expect(windowsInstaller?.releaseUrl).toMatch(/\/v1\.4\.0\/Helle-Windows-x64-setup\.exe$/);

      expect(noReleaseYet.status).toBe(UPDATE_STATUS_CODES.UP_TO_DATE);
      expect(serverError.status).toBe(UPDATE_STATUS_CODES.ERROR);
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    }

    // Real unintercepted live GitHub Releases endpoint check
    const liveGithub = await checkForHelleUpdate();
    expect([
      UPDATE_STATUS_CODES.UP_TO_DATE,
      UPDATE_STATUS_CODES.AVAILABLE,
      UPDATE_STATUS_CODES.ERROR,
    ]).toContain(liveGithub.status);
    expect(liveGithub.releaseUrl.startsWith("https://github.com/coredium98/helle/")).toBe(true);
  });
});
