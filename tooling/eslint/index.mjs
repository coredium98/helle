import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export function createEslintConfig({ forbiddenImports = [] } = {}) {
  return tseslint.config(
    {
      ignores: ["**/dist/**", "**/node_modules/**", "**/.turbo/**"],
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
