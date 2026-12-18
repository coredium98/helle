import { GRAMMAR_CHAPTERS_A1_A2 } from "./grammar-chapters-a1a2";
import { GRAMMAR_CHAPTERS_SYSTEM } from "./grammar-chapters-system";
import type { GrammarTheoryModule } from "./schemas";

export const GRAMMAR_THEORY_MODULES: GrammarTheoryModule[] = [
  ...GRAMMAR_CHAPTERS_A1_A2,
  ...GRAMMAR_CHAPTERS_SYSTEM,
];
