# Helle

**Helle** (_die Helle_: clarity and brightness in German; _"helle sein"_: sharp-minded in Berlin slang) is an open-source macOS and Web learning application engineered for visual and dyslexic learners acquiring functional German (A1 to C1) for life and work in Berlin.

## Scientific and Design Foundations

- **Paul Nation's Four Strands (4 x 25%)**: Balances explicit morphological study (_Word Workshop_), graded 95%-comprehensible Berlin discourse (_Berlin Situations_), active retrieval and input processing (_Active Practice_), and phonological speed automatization (_Fluency and Voice_).
- **Reinvented 3-Rail Magnetic Stem Tree**: Replaces unstable force-directed physics graphs with a deterministic spatial layout: pinned left root anchor, notched separable bricks (`[an] ╌ [kom·men]`), bi-state stress-shift bricks (_Wechselpräfixe_: `ÚM·fah·ren` vs `um·FÁH·ren`), and welded inseparable monoblocs (`[be·kom·men]`), paired with a 3-clause _Satzklammer_ bracket stage (_Hauptsatz_, _Perfekt_ `-ge-` wedge, _Nebensatz_ re-weld).
- **Dyslexia Cognitive Ergonomics (Rello & Baeza-Yates; Kormos; Paivio)**: Warm Matte Paper reading canvas (`#FAF8F5` Light / `#1E1E22` Dark), Apple `SF Pro` typography with zero italics, `>= 16px` floor on all `lang="de"` words, middle-dot morpheme segmentation, shape-plus-zone noun gender anchors (`■ der`, `● die`, `◆ das`), and transposition-tolerant orthographic evaluation (`ie`/`ei`).
- **Predictive Local Engine**: FSRS v5 (`ts-fsrs`) with Day-1 3-minute placement calibration, predictive Dyslexia Confusion Graph injecting side-by-side contrastive cards, Bill VanPatten OVS case-decoding drills, offline Morphological & _Satzklammer_ X-Ray Scanner, and marginal coverage optimization toward the 3,000-family (95% spoken comprehension) milestone.
- **Apple macOS 27 Human Interface Guidelines**: Two-layer material separation (`Liquid Glass` floating Sidebar and max-3-group Toolbar capsules, crisp blur-free content canvas, `1pt` Split View dividers, full macOS Menu Bar parity, native `AVSpeechSynthesizer` German voice-quality audit, and `Application Support` persistence).

## Monorepo Architecture (`pnpm` + `Turborepo` + Swift 6)

```text
helle/
├── apps/
│   ├── desktop/                 # Native Swift 6 macOS application shell (Helle.app)
│   └── web/                     # Thin Vite + React + TypeScript host shell
├── packages/
│   ├── corpus/                  # Verified A1-C1 bilingual (FR/EN) lexicon, Zod schemas, Cornelsen index
│   ├── i18n/                    # Parity-tested French and English UI catalogs
│   ├── ui/                      # Apple macOS 27 HIG design system and magnetic word bricks
│   ├── learning-engine/         # FSRS v5, Confusion Graph, X-Ray Scanner, Dyslexia Orthography, 95% Coverage
│   ├── db/                      # Local-first persistence proxy and CSV exporter
│   ├── platform/                # Native macOS / Web audio, syllable karaoke, and i+1 scene composer
│   ├── feature-morphology/      # Vertical slice: 3-Rail Tree, Compass, Matrix, Nouns/Komposita, Spatial Cases
│   ├── feature-berlin/          # Vertical slice: Clear vs Berlin Street dialogues, X-Ray Scanner, i+1 Generator
│   ├── feature-practice/        # Vertical slice: 3-min Calibration, FSRS v5, VanPatten OVS decoding
│   └── feature-fluency/         # Vertical slice: Syllable-karaoke shadowing and speed automatization
├── tooling/                     # Shared TypeScript and ESLint boundary configurations
├── scripts/                     # Linguistic ETL sanitizer, hygiene verifier, macOS .app bundler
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
