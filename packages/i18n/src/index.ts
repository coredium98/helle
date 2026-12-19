import { en } from "./en";
import { fr, type TranslationCatalog, type TranslationKey } from "./fr";

export * from "./codes";
export * from "./shared-config";
export { en, fr, type TranslationCatalog, type TranslationKey };

export type UiLocale = "fr" | "en";

const CATALOGS: Record<UiLocale, TranslationCatalog> = { fr, en };

export function translate(
  locale: UiLocale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const catalog = CATALOGS[locale] ?? fr;
  let template = catalog[key] ?? fr[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replaceAll(`{${k}}`, String(v));
    }
  }
  return template;
}
