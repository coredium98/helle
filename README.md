# Helle

**Helle** (_die Helle_: clarity and brightness in German; _"helle sein"_: sharp-minded in Berlin slang) is an open-source macOS and Web learning application engineered for visual and dyslexic learners acquiring functional German (A1 to C1) for life and work in Berlin.

## Scientific and Design Foundations

- **Paul Nation's Four Strands (4 x 25%)**: Balances explicit morphological study (_Word Workshop_), graded 95%-comprehensible Berlin discourse (_Berlin Situations_), active retrieval and input processing (_Active Practice_), and phonological speed automatization (_Fluency and Voice_).
- **Reinvented 3-Rail Magnetic Stem Tree**: Replaces unstable force-directed physics graphs with a deterministic spatial layout: pinned left root anchor connected via an SVG magnetic stem spine to three macOS Inset Grouped rails: notched separable bricks (`[an] ╌ [kom·men]`), Bouma-preserving stress-shift bricks (_Wechselpräfixe_: `um·fah·ren` with prefix vs stem stress bar), and welded inseparable monoblocs (`[be·kom·men]`), paired with a 3-slot _Satzklammer_ structural tension stage (_Hauptsatz_, _Perfekt_ `-ge-` wedge, _Nebensatz_ re-weld).
- **Dyslexia Cognitive Ergonomics (Rello & Baeza-Yates; Kormos; Paivio)**: Warm Matte Paper reading canvas (`#FAF8F5` Light / `#1E1E22` Dark), Apple `SF Pro` typography with zero italics, `>= 16px` floor on all `lang="de"` words, middle-dot morpheme segmentation, optional vowel-length macrons (`fāh·ren`), SVG shape-plus-zone noun gender badges (`der`, `die`, `das`), single-brick amber feedback, and Class I Ablaut-aware transposition evaluation (`ie`/`ei`).
- **Predictive Local Engine**: FSRS v5 (`ts-fsrs`) due/retrievability scheduling with 5-band SUBTLEX-DE placement calibration, 3-tier graduated output ladder (tactile brick assembly -> morpheme cloze -> full written/spoken production), dynamic Dyslexia Confusion Graph injecting active contrastive pairs, Bill VanPatten OVS case-decoding drills, offline Morphological & _Satzklammer_ X-Ray Scanner, and 100%-known fluency shadowing pool.
- **Apple macOS 27 Human Interface Guidelines**: Two-layer material separation (`Liquid Glass` floating Sidebar and max-3-group Toolbar capsules, crisp blur-free content canvas, `1pt` Split View dividers, localized FR/EN 6-menu macOS Menu Bar, native `AVSpeechSynthesizer` boundary sync, on-device `SFSpeechRecognizer` `de-DE`, macOS Keychain BYOK storage, and native `SQLite3` persistence).

## Monorepo Architecture (`pnpm` + `Turborepo` + Swift 6)

```text
helle/
├── apps/
│   ├── desktop/                 # Native Swift 6 macOS application shell (Helle.app)
│   └── web/                     # Thin Vite + React + TypeScript host shell (< 150 LOC)
├── packages/
│   ├── corpus/                  # Verified A1-C1 bilingual (FR/EN) lexicon, 55 roots, 135 verbs, Cornelsen index
│   ├── i18n/                    # Parity-tested French and English UI catalogs
│   ├── ui/                      # Apple macOS 27 HIG design system, SF Symbols, magnetic word bricks, window shell
│   ├── learning-engine/         # FSRS v5, 3-tier ladder, Confusion Graph, X-Ray Scanner, Dyslexia Orthography
│   ├── db/                      # Drizzle ORM sqlite-proxy schema, Zod persistence driver, CSV & Anki TSV export
│   ├── importer-apkg/           # Local .apkg ZIP unpacker, audio indexer, and German noun gender guard
│   ├── platform/                # Native macOS / Web TTS & STT bridge, Keychain BYOK, and workspace controller
│   ├── feature-morphology/      # Vertical slice: 3-Rail Tree, Compass, Matrix, Nouns/Komposita, Spatial Cases
│   ├── feature-berlin/          # Vertical slice: Clear vs Berlin Street dialogues, X-Ray Scanner, i+1 Generator
│   ├── feature-practice/        # Vertical slice: 5-band Calibration, FSRS v5, 3-tier output, VanPatten OVS
│   └── feature-fluency/         # Vertical slice: 100%-known syllable-karaoke shadowing and STT pronunciation check
├── tooling/                     # Shared TypeScript and DRY ESLint boundary configurations
├── scripts/
│   ├── build/                   # Permanent build, icon generator, and hygiene verification scripts
│   └── etl/                     # Corpus ingestion and legacy sanitization scripts
└── e2e/                         # Playwright E2E and DOM getBoundingClientRect() collision suite
```

## Quick Start

```bash
# Install workspace dependencies
corepack pnpm install

# Run full verification suite (format, ESLint boundaries, TypeScript, Vitest T1, Vite build)
corepack pnpm check

# Launch development server
corepack pnpm dev

# Bundle native macOS application (dist.noindex/Helle.app)
make app
```

## License

MIT License. Copyright (c) 2026 `coredium98`.
