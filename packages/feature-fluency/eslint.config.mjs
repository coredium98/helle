import { createEslintConfig } from "@helle/eslint-config";
export default createEslintConfig({
  forbiddenImports: [
    {
      group: [
        "@helle/feature-morphology",
        "@helle/feature-berlin",
        "@helle/feature-practice",
        "@helle/web",
      ],
      message: "Features cannot import other features or apps.",
    },
  ],
});
