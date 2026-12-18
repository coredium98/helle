import { describe, expect, it } from "vitest";
import { en, fr, translate } from "./index";

function extractPlaceholders(text: string): string[] {
  return [...text.matchAll(/\{([a-zA-Z0-9_]+)\}/g)].map((m) => m[1]!).sort();
}

describe("@helle/i18n parity and hygiene", () => {
  it("enforces 100% key parity between fr and en catalogs", () => {
    const frKeys = Object.keys(fr).sort();
    const enKeys = Object.keys(en).sort();
    expect(enKeys).toEqual(frKeys);
  });

  it("enforces identical interpolation placeholders and zero em-dashes across locales", () => {
    for (const key of Object.keys(fr) as Array<keyof typeof fr>) {
      const frVal = fr[key];
      const enVal = en[key];
      expect(frVal.length).toBeGreaterThan(0);
      expect(enVal.length).toBeGreaterThan(0);
      expect(extractPlaceholders(enVal)).toEqual(extractPlaceholders(frVal));
      expect(frVal).not.toContain("\u2014");
      expect(enVal).not.toContain("\u2014");
    }
  });

  it("interpolates dynamic parameters cleanly", () => {
    const text = translate("fr", "toolbar.coverage.label", { unlocked: 420 });
    expect(text).toBe("Berlin 95 % : 420 / 3000 familles");
  });
});
