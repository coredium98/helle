import { createEslintConfig } from "@helle/eslint-config";
export default createEslintConfig({
  forbiddenImports: [
    {
      group: ["@helle/feature-*", "@helle/web"],
      message: "Foundation packages cannot depend on features or apps.",
    },
  ],
});
