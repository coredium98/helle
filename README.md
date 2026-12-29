# Helle

**Helle** (_die Helle_: clarity and brightness in German; _"helle sein"_: sharp-minded in Berlin slang) is an open-source macOS, Windows 11, and Web learning application engineered for visual and dyslexic learners acquiring functional German (A1 to C1, with a multilingual core ready for French and Tunisian/Standard Arabic).

## Scientific and Design Foundations

- **Paul Nation's Four Strands (4 x 25%)**: Balances zero-translation guided conceptual study (_Guided Path_ and _Concepts & Grammar_), graded 95%-comprehensible Berlin discourse (_Berlin Immersion_), active retrieval and input processing (_Active Practice_), and phonological speed automatization (_Fluency and Voice_).
- **Reinvented 1-to-1 Magnetic Verb Tree and Single-Verb Matrix**: Replaces unstable force-directed physics graphs with a deterministic spatial layout: pinned left root anchor connected via SVG Bézier curves to three Inset Grouped rails: notched separable bricks (`[an] ╌ [kom·men]`), Bouma-preserving stress-shift bricks (_Wechselpräfixe_: `um·fah·ren` with prefix vs stem stress bar), and welded inseparable monoblocs (`[be·kom·men]`), paired with a 3-slot _Satzklammer_ structural stage (_Hauptsatz_, _Perfekt_ `-ge-` wedge, _Nebensatz_ re-weld).
- **Dyslexia and Multilingual Script Ergonomics (Rello & Baeza-Yates; Kormos; Paivio)**: Warm Matte Paper reading canvas (`#FAF8F5` Light / `#1E1E22` Dark), zero italics, `>= 16px` floor on target-language words, middle-dot morpheme segmentation on Latin scripts, ligature-safe root-cluster highlighting without middle dots on `RTL` cursive Arabic (`ar-TN` Derja Tounsia + `MSA` roots), SVG shape-plus-zone noun gender badges (`der`, `die`, `das`), and dyslexia-aware transposition grading.
- **Predictive Local Engine**: FSRS v5 (`ts-fsrs`) due/retrievability scheduling with isolated per-language SQLite learner profiles (`schemaVersion: 2`), 5-band SUBTLEX-DE placement calibration, 3-tier graduated output ladder, dynamic Dyslexia Confusion Graph, Bill VanPatten OVS case-decoding drills, offline _Satzklammer_ X-Ray Scanner, and 100%-known fluency shadowing pool.
- **Native Dual-Host Desktop Experience**:
  - **macOS (`apps/desktop-macos`, Swift 6 + AppKit)**: Apple macOS 27 HIG two-layer Liquid Glass chrome, 120Hz `HelleMainWindow.sendEvent(_:)` window dragging, localized FR/EN 6-menu `NSMenu` bar, `AVSpeechSynthesizer` character-boundary sync, `SFSpeechRecognizer`, macOS Keychain BYOK storage, and native `SQLite3`.
  - **Windows 11 (`apps/desktop-tauri`, Tauri 2 + Rust + WebView2)**: Fluent 2 typography (`Segoe UI Variable` / `Cascadia Code`), native `Ctrl` shortcuts, bundled `rusqlite` SQLite3 persistence binary-compatible with macOS, `.msi` and `.exe` installers, and 4-way machine-checked IPC parity (`shared/schema/commands.json`).

## Monorepo Architecture (`pnpm` + `Turborepo` + Swift 6 + Tauri 2 Rust)

```text
helle/
├── apps/
│   ├── desktop-macos/           # Native Swift 6 macOS application host (Helle.app)
│   ├── desktop-tauri/           # Cross-platform Tauri 2 Rust host for Windows 11 (.msi/.exe) & macOS
│   └── web/                     # Thin Vite 8 + React 19 lazy-chunked host shell (< 150 LOC)
├── shared/
│   ├── config/                  # Canonical cross-platform defaults (helle-defaults.json)
│   └── schema/                  # Canonical 16-command IPC contract (commands.json)
├── packages/
│   ├── i18n/                    # Parity-tested French (fr-CA) and English (en-US) UI catalogs & codes
│   ├── language-core/           # Multilingual orthography & voice descriptors (DE, FR, AR-TN + MSA RTL)
│   ├── corpus/                  # Verified A1-C1 bilingual lexicon, 12 Guided Units, 20 tables, Cornelsen index
│   ├── ui/                      # Apple macOS HIG + Windows 11 Fluent 2 design system & window shell
│   ├── learning-engine/         # FSRS v5, 3-tier ladder, Confusion Graph, X-Ray Scanner, Orthography
│   ├── db/                      # Schema v2 per-language SQLite/localStorage profiles, CSV & Anki TSV export
│   ├── importer-apkg/           # Local .apkg ZIP unpacker, audio indexer, and German noun gender guard
│   ├── platform/                # Dual-host Swift/Tauri IPC client, speech, AI composer, controller
│   ├── feature-course/          # Vertical slice: 12-unit Zero-Translation Guided Path & 6 Native Concepts
│   ├── feature-morphology/      # Vertical slice: 1-to-1 Verb Tree, Matrix, Nouns/Komposita, Cases, Cornelsen
│   ├── feature-berlin/          # Vertical slice: Clear vs Berlin Street dialogues, X-Ray Scanner, i+1 AI
│   ├── feature-practice/        # Vertical slice: 5-band Calibration, FSRS v5, 3-tier output, VanPatten OVS
│   └── feature-fluency/         # Vertical slice: 100%-known syllable-karaoke shadowing & STT check
├── docs/                        # Architecture, IPC protocol, Science traceability, and ADRs 0001-0004
├── scripts/build/               # Build, 5-manifest SemVer bump, icon generation, and hygiene verification
└── e2e/                         # Playwright E2E and DOM getBoundingClientRect() geometry suite (0 mocks)
```

See [docs/architecture.md](docs/architecture.md) and [docs/ipc-protocol.md](docs/ipc-protocol.md) for full architectural and wire-protocol specifications.

## Download

Each [release](https://github.com/coredium98/helle/releases/latest) has `Helle-macOS-arm64.dmg` for Macs with Apple silicon and `Helle-Windows-x64-setup.exe` (or `.msi`) for Windows, with their SHA-256 checksums. On a Mac, open the disk image and drag Helle to Applications.

The files are not signed by Apple or Microsoft yet, so both systems show a warning the first time.

## Quick Start

```bash
# Install workspace dependencies
corepack pnpm install

# Run full web & package verification (format, ESLint boundaries, hygiene, TypeScript, Vitest, Vite build)
corepack pnpm check

# Run native macOS Swift 6 and cross-platform Tauri 2 Rust tests
swift test
cargo test --manifest-path apps/desktop-tauri/Cargo.toml

# Launch development server
corepack pnpm dev

# Build Helle and install it in /Applications (replaces the installed copy)
make install

# Build only the app (dist.noindex/Helle.app), or the disk image to share it
make app
make dmg
```

## License

MIT License. Copyright (c) 2026 `coredium98`.
