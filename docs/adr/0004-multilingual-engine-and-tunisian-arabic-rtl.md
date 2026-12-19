# ADR 0004: Multilingual Language Core and Tunisian Family Arabic + Standard Arabic Root Bridge

## Status

Accepted

## Context

Helle's long-term roadmap expands beyond German (`de-DE`) to French (`fr-CA` / `fr-FR`) and Arabic (`ar-TN` + `MSA`). Specifically, the Arabic track targets a Francophone learner acquiring spoken Tunisian family Arabic (_Derja Tounsia_) to understand and participate in everyday home conversations with a Tunisian spouse and children, while also being able to read connected Arabic script and decode shared triconsonantal roots (_جذر_) across spoken Tunisian and Modern Standard Arabic (_Fuṣḥā_).

Two architectural pitfalls had to be solved before scaling German or adding French and Arabic packs:

1. **Latin-only orthographic assumptions**: Inserting middle-dot syllable separators (`·`, U+00B7) works well for Latin morphemes (`nach·den·ken`), but inserting any character between joined letters in cursive Arabic (`كتب`) destroys Unicode contextual letter shaping and renders disconnected, unreadable isolated glyphs.
2. **Monolithic single-language state and bundle**: Storing `cards`, `confusions`, and `completedUnitIds` only at the root of the persistence snapshot would mix FSRS stability records across languages, and bundling all language packs eagerly would exceed `500 kB` per chunk.

## Decision

1. **Create `@helle/language-core` (`packages/language-core`)**:
   - Define declarative `TargetLanguageDescriptor` profiles (`de`, `fr`, `ar`) specifying `direction` (`ltr` vs `rtl`), `script` (`latin` vs `arabic`), `bcp47Primary` / `bcp47Fallbacks`, `lineHeightRatio` (`1.55` Latin vs `1.85` Arabic for _harakat_ vowel clearance), `segmentationStrategy`, and `morphologyEngine`.
   - Model the **Tunisian Spoken Family + Standard Root Bridge (`ar-TN` + `MSA`)** directly in the Arabic descriptor:
     - Circumfix negation `ما ... ـش` (_mā [verb] -sh_, e.g. `ما نفهمش` _mā nefhemsh_), structurally homologous to French _ne ... pas_ and German _Satzklammer_.
     - Maghrebi 1st-person verb framing: singular `نـ` (_n-_, `نَفْهَم` _nefhem_ = I understand) vs plural `نـ ... ـو` (_n- ... -ū_, `نَفْهْمُو` _nefhmū_ = we understand).
     - Tunisian _Arabizi_ chat digit decoding (`2` -> `ء`, `3` -> `ع`, `5` -> `خ`, `7` -> `ح`, `8` -> `غ`, `9` -> `ق`) so family messages typed in Latin numerals bridge seamlessly to Arabic script.
2. **Enforce Ligature-Safe Arabic Rendering (`LIGATURE_SAFE_ROOT_HIGHLIGHT`)**:
   - `formatTargetScriptWord` mechanically strips any `·` middle dot whenever `script === "arabic"` and supports toggling optional _harakat_ short vowels (`stripArabicHarakat`).
   - `highlightArabicRootClusters` maps 3-consonant roots onto grapheme clusters (`base letter + attached harakat`) without inserting separator characters, paired with CSS `[lang^="ar"], [dir="rtl"] { line-height: 1.85; letter-spacing: 0 !important; }`.
3. **Isolate Per-Language Learner Profiles (`schemaVersion: 2`) and Prioritize Chunks**:
   - `@helle/db` upgrades snapshots losslessly from `schemaVersion: 1` to `schemaVersion: 2`, maintaining isolated `languageProfiles` (`de`, `fr`, `ar`) swapped atomically via `switchSnapshotTargetLanguage`.
   - `apps/web` lazy-loads feature workspaces (`React.lazy`) and partitions corpus/vendor modules via Rolldown `codeSplitting.groups`, keeping every production chunk below `435 kB`.

## Consequences

- German corpus expansion can proceed immediately without coupling future French or Tunisian/Standard Arabic packs to German-specific assumptions.
- Switching target languages preserves 100% of each language's FSRS memory schedule and Guided Path progress independently.
