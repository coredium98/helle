import { createEslintConfig } from "@helle/eslint-config";
export default createEslintConfig({
  forbiddenImports: [
    {
      group: [
        "@helle/feature-morphology",
        "@helle/feature-practice",
        "@helle/feature-fluency",
        "@helle/web",
      ],
      message: "Features cannot import other features or apps.",
    },
  ],
});
