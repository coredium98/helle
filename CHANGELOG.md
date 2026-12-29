# Changelog

All notable changes to Helle are documented in this file.

## [Unreleased]

## [1.10.0] - 2026-12-29

### Added

- Drag-and-drop macOS disk image (`Helle-macOS-arm64.dmg`) and SHA-256 checksums in each GitHub Release.
- `make install` builds Helle, replaces the copy in `/Applications` after the running app has saved and quit, and removes the local duplicate. `make dmg` builds the disk image.

### Changed

- The macOS update alert downloads the disk image instead of the zip archive. The archive stays available for versions 1.9.0 and earlier.
- A GitHub Release is published only once the macOS and Windows files are both built, under names that stay the same for every version.

### Fixed

- Windows installers, missing from every release since 1.8.0 because the Tauri build command ran in the wrong folder.

## [1.9.0] - 2026-12-19

### Added

- 20-unit high-frequency spiral Guided Course (`STAGE_A1_1`, `STAGE_A1_2`, `STAGE_A2`, `STAGE_B1`) aligned directly with Goethe-Institut CEFR and Cornelsen _Grammatik aktiv A1-B1_ chapters (1 focus rule + 5 to 7 new bricks per unit, `>= 80%` spiral recycling of previous units, and 24 new everyday A1-B1 foundation lexeme entries).
- 4-stage Active Retrieval Lesson Engine (`@helle/feature-course`):
  - Stage 1 (`Rule, Sounds & Dialogue`): single rule anchor, clickable audio bricks, controlled `i+1` spiral mini-dialogue, and 2 active dialogue comprehension checks.
  - Stage 2 (`Assembly with Distractors`): 60 conversational clause-assembly exercises with 2 to 3 morphological/word-order distractors, zero German prompt leaks, zero capitalization or trailing-punctuation spoilers, and live FSRS v5 + Dyslexia `ConfusionGraph` grading.
  - Stage 3 (`Memory Recall`): 60 blank-slate written recall exercises without a word bank, graded via dyslexia-tolerant `evaluateWrittenGerman` (preserving FSRS grammar credit on benign adjacent letter transpositions).
  - Stage 4 (`Mastery & FSRS Anchor`): live unit challenge breakdown (`8` active checks per unit) and real-time FSRS v5 stability readout.
- Mechanical anti-spoiler Vitest suite (`packages/corpus/src/corpus.test.ts`) auditing all 120 active unit exercises and lossless `LEGACY_COURSE_UNIT_ID_MAP` migration for existing snapshots.

## [1.8.2] - 2026-12-18

### Changed

- Upgraded remaining workspace dependencies from Dependabot PRs `#26` to `#28`: `drizzle-orm` `0.45.4`, `@types/node` `26.6.12`, `globals` `17.15.0`, and `@playwright/test` `1.66.1`.

## [1.8.1] - 2026-12-18

### Changed

- Upgraded cross-platform dependencies from Dependabot PRs `#22` to `#25`: `rusqlite` `0.44.0`, `ureq` `3.6.0` (native OS TLS), `dirs` `7.0.0`, and `typescript` `6.0.3` (pinning `< 7.0.0` in Dependabot until `typescript-eslint` adds TS 7 support).

## [1.8.0] - 2026-12-18

### Added

- Cross-platform Windows 11 and macOS Tauri 2 Rust desktop host (`apps/desktop-tauri`) implementing all 16 canonical IPC commands (`helle_ipc`), bundled `rusqlite` SQLite3 persistence binary-compatible with macOS `learner_snapshots`, legacy JSON migration, private credential storage, external URL allowlist validation, and real TCP AI completions.
- Windows 11 Fluent 2 platform styling (`:root[data-platform="windows"]` with `Segoe UI Variable`, `Cascadia Code`, Fluent 2 accent tokens, `6px`/`10px` radii, and dynamic `Ctrl+K` vs `⌘K` shortcut badges).
- 4-way automated IPC contract parity test (`Schema <-> TypeScript <-> Swift <-> Rust`) and 5-manifest SemVer lockstep verification (`package.json`, `@helle/i18n`, `Info.plist`, `tauri.conf.json`, `Cargo.toml`).
- Multi-OS GitHub Actions CI (`ubuntu-latest`, `macos-15` Swift, `macos-15` Rust, `windows-latest` Rust) and dual macOS + Windows 11 installer release pipeline (`Helle-macOS.zip`, `.msi`, `.exe`).
- Enterprise architecture and protocol documentation (`docs/architecture.md`, `docs/ipc-protocol.md`, `docs/adr/0003-dual-host-swift-and-tauri-windows.md`, `docs/adr/0004-multilingual-engine-and-tunisian-arabic-rtl.md`).

## [1.7.0] - 2026-12-18

### Added

- Multilingual foundation package `@helle/language-core` modeling German (`de-DE`), French (`fr-CA` / `fr-FR`), and Tunisian Spoken Arabic + Standard Arabic Root Bridge (`ar-TN` / `MSA`, `RTL`, `ma ... -sh` circumfix negation, `n-` / `n-...-u` Maghrebi verb framing, optional `harakat` toggle, Tunisian Arabizi digit decoding, and ligature-safe root-consonant highlighting that never inserts middle dots into joined Arabic script).
- Per-language SQLite and `localStorage` learner profiles (`languageProfiles` in `schemaVersion: 2`) with lossless automatic migration from `schemaVersion: 1` snapshots and complete FSRS isolation when switching target languages.

### Changed

- Split web feature workspaces (`React.lazy`) and German corpus modules into modular `< 400 kB` chunks (`helle-pack-de-course`, `helle-pack-de-verbs`, `helle-pack-de-lexicon`), eliminating the `> 500 kB` startup bundle bottleneck.

## [1.6.0] - 2026-12-18

### Added

- Canonical shared configuration (`shared/config/helle-defaults.json`) and machine-checked IPC command contract (`shared/schema/commands.json`) verified across TypeScript and Swift by `ipc-and-config-parity.test.ts`.
- Dual-host `HelleBridgeClient` (`packages/platform/src/bridge-client.ts`) supporting both native macOS Swift `WKWebView` and cross-platform Windows/macOS Tauri 2 Rust (`helle_ipc`), plus Windows `Ctrl+1..9` keyboard shortcut parity.

### Changed

- Split monolithic UI and platform modules (`HelleWindowShell.tsx`, `QuickJumpSpotlight.tsx`, `SettingsWorkspace.tsx`, `window-chrome.ts`, `bridge-client.ts`, `speech-service.ts`, `ai-composer.ts`, `update-checker.ts`, `workspace-meta-selectors.ts`, `useHelleKeyboardAndMenuShortcuts.ts`), removed legacy `scripts/etl/` seed scripts, and renamed `apps/desktop` to `apps/desktop-macos`.

## [1.5.2] - 2026-12-18

### Fixed

- Fixed native macOS window dragging and titlebar double-click zoom across non-fullscreen windows by tracking `.leftMouseDragged` frame updates and `lastLeftMouseDownEvent` directly in `HelleMainWindow.sendEvent(_:)` plus `[data-window-drag="true"]` chrome surfaces (`beginChromeDrag()`), matching `VersoWindow` so WebKit's `WKFlippedView` never drops mouse-down events.

### Changed

- Removed the redundant Settings gear icon from the top-right toolbar capsule (`Réglages` remains in the Sidebar footer and `Helle > Réglages…` `⌘,`) and aligned the `56px` bottom hairline across the center toolbar and Right Inspector header.

## [1.5.1] - 2026-12-18

### Changed

- Upgraded GitHub Actions workflows (`actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`, `actions/upload-artifact@v7`) for native Node 24 runner compatibility.
- Upgraded runtime and development dependencies across the monorepo (`zod` `4.6.7`, `ts-fsrs` `6.0.1`, `vite` `8.4.4`, `vitest` `5.1.2`, `@vitejs/plugin-react` `6.3.1`, `eslint` `10.17.0`, and `jsdom` `31.3.0`).

## [1.5.0] - 2026-12-18

### Added

- Synchronous native AppKit window dragging and titlebar double-click action (`HelleMainWindow.sendEvent` + `HelleInteractiveWebView` first-mouse click-through + `syncNativeTitlebarHitRegions`) across the entire `52pt` top band of Sidebar, Center Toolbar, and Right Inspector while preserving traffic lights, `5pt` window resize edges, and toolbar controls.
- Mouse-resizable Split-View dividers (`col-resize` drag handles with snap-to-collapse, double-click reset, and persisted `sidebarWidthPx` / `inspectorWidthPx`) on both Sidebar and Right Inspector boundaries, plus macOS trackpad pinch-to-zoom (`ctrlKey` / `metaKey` wheel) on the Verb Tree stage.
- Native `Fenêtre > Fermer` (`⌘W`) support that dismisses an open Settings or Spotlight sheet first before closing the window.

### Changed

- Redesigned `Réglages` (`⌘,`) as a centered macOS Modal Sheet floating over the live workspace with 6 effortless exit paths: click-outside backdrop dismissal, sticky header `Terminé` / `Done` button, sticky `✕` close button, `Escape`, `⌘,` toggle, and `⌘W`.

## [1.4.0] - 2026-12-18

### Added

- Full session-resume persistence across app quits and relaunches: Helle now remembers the active workspace strand (`activeStrand`), active Verb Tree vs Matrix view (`activeMorphView`), active verb root (`activeRootId`), active lesson step inside an unfinished unit (`activeUnitStep`), and in-progress assembled sentence bricks (`unitExerciseProgress`).
- Guaranteed synchronous quit-and-window-close SQLite flush (`applicationShouldTerminate`, `windowShouldClose`, serial `DispatchQueue`, and `window.__helleFlushPersistence`) plus frame-0 macOS menu bar locale restoration (`readSavedUiLocale`) so rapid `⌘Q` exits never lose recent actions.

## [1.3.1] - 2026-12-18

### Changed

- Removed all mocks, network route interceptors, and fake in-memory drivers across the repository (`page.route`, `fetchImpl`, `createMemoryDriver`), executing every test against real on-disk SQLite3 (`node:sqlite` and native `sqlite3`), real `localStorage` persistence reloads, real TCP HTTP servers (`node:http`) plus live GitHub Releases, and real AppKit `NSMenu` instances.
- Enforced the zero-mock invariant mechanically in `scripts/build/verify-hygiene.ts` and documented it in `AGENTS.md`.

## [1.3.0] - 2026-12-18

### Added

- Dedicated 4-part Visual Reference sidebar section (`Arbre et Verbes` `⌘6`, `Noms et Komposita` `⌘7`, `Cas et Prépositions` `⌘8`, and `Compagnon Cornelsen` `⌘9`) across web and native macOS menus.
- Dedicated `Compagnon Cornelsen` workspace for _Grammatik aktiv_ (`Vol. A1-B1` and `Vol. B2-C1`) with direct bridges to generative concept chapters, corpus verbs, and Berlin dialogues.
- Context-aware Right Inspector quick guides (`InspectorContextGuide`) for Concepts & Grammar chapters, Cases & Prepositions, Active Practice, Fluency, and Cornelsen chapters.

### Changed

- Nested sidebar sub-navigation inline directly underneath each active primary strand (`NSOutlineView` disclosure pattern) and hid duplicate unit/chapter picker walls whenever the sidebar is open.
- Scoped top toolbar capsules strictly to each active screen (`Arbre | Matrice` on Verb Tree, volume filter on Cornelsen, decoupled CEFR filter on Nouns vs Practice/Berlin, zero filter on Fluency, and auto-collapsed Inspector on Settings).
- Reconstructed split V2 separable verbs (`drucke ... aus`) in the offline X-Ray sentence scanner for direct Inspector lookup and localized all remaining SCOBA and Chunk-to-Slot visual cues in `en-US`.

## [1.2.0] - 2026-12-18

### Added

- In-app version display in Settings and sidebar, automatic and manual GitHub Releases update checker with SemVer comparison, and non-intrusive macOS update alert banner.
- Lockstep SemVer 2.0.0 + monotonic macOS `CFBundleVersion` bumper (`corepack pnpm version:bump`), CI Pull Request version-increment gate, and automatic GitHub Release + `Helle.app` zip publishing on merge to `main`.
- Enterprise repository governance (`CONTRIBUTING.md`, `SECURITY.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/dependabot.yml`, `markdownlint` CI check, and `.github/workflows/release.yml`).
- Clean separation of `scripts/build/` (permanent build & hygiene tooling) and `scripts/etl/` (corpus ingestion utilities).

## [1.1.0] - 2026-12-18

### Added

- Initial public release of the Helle monorepo (`pnpm` + `Turborepo` + Swift 6 macOS host) grounded in Paul Nation's Four Strands, FSRS v5 scheduling, and dyslexia cognitive ergonomics.
