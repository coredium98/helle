# Engineering Guidelines and Invariants: Helle

This document defines the architectural, scientific, and code-quality invariants for **Helle**. All contributors and coding agents must follow these rules without exception.

## 1. Architectural Boundaries and Zero Scattered Constants

- `apps/web`, `apps/desktop-macos/Sources/HelleApp/HelleMain.swift`, `apps/desktop-tauri/src/main.rs`, and `apps/desktop-tauri/src/lib.rs` are thin host shells (`< 150` non-empty lines each). They never implement learning algorithms, UI design-system primitives, or linguistic corpus entries.
- Cross-cutting thresholds, window geometry, storage filenames, timeouts, and FSRS defaults live exclusively in `shared/config/helle-defaults.json`. The 16 IPC commands and 5 push events live exclusively in `shared/schema/commands.json` and are verified across Schema, TypeScript, Swift, and Rust by `packages/platform/src/ipc-and-config-parity.test.ts`.
- `packages/corpus`, `packages/i18n`, `packages/language-core`, `packages/ui`, `packages/learning-engine`, `packages/db`, `packages/importer-apkg`, and `packages/platform` are foundation packages. They must never import from `packages/feature-*` or `apps/*`.
- `packages/feature-*` (`feature-course`, `feature-morphology`, `feature-berlin`, `feature-practice`, `feature-fluency`) are vertical slices. Cross-feature imports are forbidden, and imports must target a package's public root (`@helle/<pkg>`), never internal deep paths (`@helle/<pkg>/src/*`).

## 2. Code Language, Identifiers, and Multilingual Script Rules

- All code, identifiers, database columns, Zod schemas, comments, unit/E2E/Swift/Rust tests, ADRs, architecture docs, and LLM prompt templates must be written in **English**.
- Never derive an identifier, state code, or error code from human-facing text. Every lexeme, morpheme, grammar rule, dialogue, and status code carries an explicit, immutable opaque identifier (for example: `lex_v_ankommen_01`, `VOICE_QUALITY_COMPACT_ONLY`, `AI_PROVIDER_SYSTEM_CREDENTIAL_VAULT`).
- All visible UI labels live in `@helle/i18n` with full parity between French (`fr`) and English (`en`), enforced by automated tests.
- Every target-language element must carry its explicit `lang` attribute (`lang="de"`, `lang="fr"`, `lang="ar"`). Never insert middle-dot syllable separators (`·`) into connected cursive Arabic (`RTL`) words: use `@helle/language-core` `LIGATURE_SAFE_ROOT_HIGHLIGHT` grapheme clusters instead.

## 3. Punctuation and Formatting Hygiene

- Em-dashes and en-dashes are strictly banned across source code, UI catalogs, corpus entries, and documentation. Use colons (`:`), commas, or parentheses instead.
- `pnpm format:check`, `markdownlint-cli`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`, `swift test`, and `cargo test --manifest-path apps/desktop-tauri/Cargo.toml` must all pass on the final commit SHA before merging.

## 4. Apple macOS HIG, Windows 11 Fluent 2, and Dyslexia Ergonomics

- Follow Apple's two-layer macOS 27 material rule on `data-platform="macos"` (Liquid Glass navigation chrome, `78px` traffic-light clearance, `⌘` shortcuts) and Windows 11 Fluent 2 conventions on `data-platform="windows"` (`Segoe UI Variable`, `Cascadia Code`, `0px` leading inset, `6px`/`10px` radii, `Ctrl` shortcuts).
- Never place translucent glass inside the content reading canvas. Content sits on Warm Matte Paper (`#FAF8F5` in Light, `#1E1E22` in Dark) to eliminate halation.
- Never use italics anywhere in the UI or examples. Enforce a `>= 16px` floor on Latin target words (`>= 18px` with `line-height: 1.85` on Arabic target words) and shape-plus-position dual coding (never color alone).

## 5. Zero Mocks: Real Execution Only

- Mocks, stubs, spies, network route interceptors, and test-only fake drivers are strictly forbidden across all unit, integration, E2E, Swift, and Rust tests (`vi.mock`, `vi.fn`, `vi.spyOn`, `vi.stubGlobal`, `page.route`, `route.fulfill`, `fetchImpl`, `createMemoryDriver`, `msw`, `nock`, `mockall`).
- Every test must exercise real engines and wire protocols: on-disk SQLite3 databases (`node:sqlite`, native macOS `sqlite3`, and Rust `rusqlite`), real `localStorage` persistence across reloads, real TCP HTTP sockets (`node:http`, Rust `std::net::TcpListener`, and live endpoints), real zip/Anki `.apkg` byte archives, and real AppKit/WebKit objects.
- `scripts/build/verify-hygiene.ts` enforces this rule mechanically on every pull request.
