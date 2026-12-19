import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 50,
            },
            {
              name: "schema-vendor",
              test: /node_modules[\\/](zod|ts-fsrs|fflate)[\\/]/,
              priority: 40,
            },
            {
              name: "helle-foundation",
              test: /(packages[\\/]i18n|shared)[\\/]/,
              priority: 35,
            },
            {
              name: "helle-pack-de-verbs",
              test: /packages[\\/]corpus[\\/]src[\\/]verbs[\\/]/,
              priority: 30,
            },
            {
              name: "helle-pack-de-grammar",
              test: /packages[\\/]corpus[\\/]src[\\/](grammar-chapters-|grammar-theory|berlin-dialogues)/,
              priority: 26,
            },
            {
              name: "helle-pack-de-course",
              test: /packages[\\/]corpus[\\/]src[\\/](course[\\/]|guided-course)/,
              priority: 25,
            },
            {
              name: "helle-pack-de-lexicon",
              test: /packages[\\/]corpus[\\/]/,
              priority: 20,
            },
            {
              name: "helle-engine",
              test: /packages[\\/](learning-engine|language-core|db|importer-apkg)[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
});
