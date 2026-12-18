import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export const FOUNDATION_PACKAGES = [
  "@helle/corpus",
  "@helle/i18n",
  "@helle/ui",
  "@helle/learning-engine",
  "@helle/db",
  "@helle/importer-apkg",
  "@helle/platform",
];

export const FEATURE_PACKAGES = [
  "@helle/feature-course",
  "@helle/feature-morphology",
  "@helle/feature-berlin",
  "@helle/feature-practice",
  "@helle/feature-fluency",
];

export const APP_PACKAGES = ["@helle/web"];

export function createEslintConfig({ forbiddenImports = [] } = {}) {
  return tseslint.config(
    {
      ignores: [
        "**/dist/**",
        "**/dist.noindex/**",
        "**/node_modules/**",
        "**/.turbo/**",
        "**/.build/**",
        "**/playwright-report/**",
        "**/test-results/**",
      ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      languageOptions: {
        globals: {
          ...globals.browser,
          ...globals.node,
        },
      },
      rules: {
        "@typescript-eslint/no-explicit-any": "error",
        "@typescript-eslint/no-non-null-assertion": "error",
        "@typescript-eslint/no-unused-vars": [
          "error",
          { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
        ],
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["@helle/*/src/*", "@helle/*/src/**"],
                message: "Import exclusively from package public entrypoints (@helle/<pkg>).",
              },
              ...forbiddenImports,
            ],
          },
        ],
      },
    },
  );
}

export function createFoundationEslintConfig() {
  return createEslintConfig({
    forbiddenImports: [
      {
        group: [...FEATURE_PACKAGES, ...APP_PACKAGES],
        message: "Foundation packages must never import feature or app packages.",
      },
    ],
  });
}

export function createFeatureEslintConfig(selfPackageName) {
  const otherFeatures = FEATURE_PACKAGES.filter((pkg) => pkg !== selfPackageName);
  return createEslintConfig({
    forbiddenImports: [
      {
        group: [...otherFeatures, ...APP_PACKAGES],
        message:
          "Feature packages are isolated vertical slices and cannot import sibling features or apps.",
      },
    ],
  });
}
