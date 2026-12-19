# Engineering Guidelines and Invariants: Helle

This document defines the architectural, scientific, and code-quality invariants for **Helle**. All contributors and coding agents must follow these rules without exception.

## 1. Architectural Boundaries (Thin Apps, Vertical Feature Slices)

- `apps/web` and `apps/desktop` are thin host shells (< 150 lines of composition code). They never implement learning algorithms, UI design-system primitives, or linguistic corpus entries.
- `packages/corpus`, `packages/i18n`, `packages/ui`, `packages/learning-engine`, `packages/db`, `packages/importer-apkg`, and `packages/platform` are foundation packages. They must never import from `packages/feature-*` or `apps/*`.
- `packages/feature-*` (`feature-morphology`, `feature-berlin`, `feature-practice`, `feature-fluency`) are vertical slices. Cross-feature imports are forbidden, and imports must target a package's public root (`@helle/<pkg>`), never internal deep paths (`@helle/<pkg>/src/*`).

## 2. Code Language, Identifiers, and Internationalization

- All code, identifiers, database columns, Zod schemas, comments, unit/E2E tests, ADRs, and LLM prompt templates must be written in **English**.
- Never derive an identifier, state code, or error code from human-facing text. Every lexeme, morpheme, grammar rule, dialogue, and status code carries an explicit, immutable opaque identifier (for example: `lex_v_ankommen_01`, `VOICE_QUALITY_COMPACT_ONLY`).
- All visible UI labels live in `@helle/i18n` with full parity between French (`fr`) and English (`en`), enforced by automated tests. Every German target-language element must carry `lang="de"`.

## 3. Punctuation and Formatting Hygiene

- Em-dashes and en-dashes are strictly banned across source code, UI catalogs, corpus entries, and documentation. Use colons (`:`), commas, or parentheses instead.
- `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm test:e2e` must all pass on the final commit SHA before merging.

## 4. Apple macOS HIG and Dyslexia Ergonomics

- Follow Apple's two-layer macOS 27 material rule: translucent Liquid Glass surfaces belong exclusively to navigation and control chrome (Sidebar and floating Toolbar capsules, max 3 toolbar groups, never mixing text-labeled and icon-only controls in the same capsule).
- Never place Liquid Glass inside the content reading canvas. Content sits on Warm Matte Paper (`#FAF8F5` in Light, `#1E1E22` in Dark) to eliminate halation.
- Never use italics anywhere in the UI or examples. Enforce a `>= 16px` floor on all German target words, explicit middle-dot morpheme segmentation (`nach·denken`), and shape-plus-position dual coding (never color alone).

## 5. Zero Mocks: Real Execution Only

- Mocks, stubs, spies, network route interceptors, and test-only fake drivers are strictly forbidden across all unit, integration, E2E, and Swift tests (`vi.mock`, `vi.fn`, `vi.spyOn`, `vi.stubGlobal`, `page.route`, `route.fulfill`, `fetchImpl`, `createMemoryDriver`, `msw`, `nock`).
- Every test must exercise real engines and wire protocols: on-disk SQLite3 databases (`node:sqlite` and native `sqlite3`), real `localStorage` persistence across reloads, real TCP HTTP sockets (`node:http` and live endpoints), real zip/Anki `.apkg` byte archives, and real AppKit/WebKit objects.
- `scripts/build/verify-hygiene.ts` enforces this rule mechanically on every pull request.
