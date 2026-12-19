# Architecture

Helle separates linguistic domain packs, dyslexia-safe orthography plugins, local-first predictive scheduling, visual design-system primitives, and native operating-system hosts so every layer can evolve and be verified independently without mocks or scattered magic constants.

## System Topology

```mermaid
flowchart TD
  SharedConfig["shared/config/helle-defaults.json"]
  SharedSchema["shared/schema/commands.json"]

  subgraph Hosts["Thin Host Shells (< 150 LOC each)"]
    WebHost["apps/web (Vite 8 + React 19 Lazy Composition)"]
    MacHost["apps/desktop-macos (Swift 6 + AppKit + WKWebView)"]
    WinHost["apps/desktop-tauri (Tauri 2 + Rust + WebView2)"]
  end

  subgraph Features["Vertical Feature Slices (Lazy Chunks)"]
    FeatCourse["@helle/feature-course"]
    FeatMorph["@helle/feature-morphology"]
    FeatBerlin["@helle/feature-berlin"]
    FeatPractice["@helle/feature-practice"]
    FeatFluency["@helle/feature-fluency"]
  end

  subgraph Foundation["Foundation Packages"]
    I18n["@helle/i18n"]
    LangCore["@helle/language-core"]
    Corpus["@helle/corpus"]
    Engine["@helle/learning-engine"]
    Db["@helle/db"]
    Apkg["@helle/importer-apkg"]
    Ui["@helle/ui"]
    Platform["@helle/platform"]
  end

  SharedConfig --> I18n
  SharedSchema --> I18n
  I18n --> LangCore
  LangCore --> Db
  Corpus --> Engine
  Engine --> Db
  Db --> Platform
  Apkg --> Platform
  Ui --> Features
  Platform --> WebHost
  Features --> WebHost
  WebHost --> MacHost
  WebHost --> WinHost
```

## Module Responsibilities

1. **`shared/` (`shared/config/helle-defaults.json` and `shared/schema/commands.json`)**
   Single source of truth for cross-platform window geometry (`1440x900`, minimum `1020x660`, `56px` topbar, `5px` resize perimeter), FSRS v5 parameters, audio speeds, AI endpoints/timeouts, storage filenames (`helle-state.sqlite`), and the 16 canonical IPC commands plus 5 host push events.

2. **`@helle/i18n` (`packages/i18n`)**
   Zero-dependency foundation leaf holding typed opaque status/strand codes, parity-tested French (`fr-CA`) and English (`en-US`) UI catalogs, and re-exported `HELLE_DEFAULTS` and `HELLE_IPC_SCHEMA`.

3. **`@helle/language-core` (`packages/language-core`)**
   Target-language descriptor registry and dyslexia-safe orthography plugins for German (`de-DE`, active), French (`fr-CA` / `fr-FR`, core-ready), and Tunisian Spoken Family Arabic paired with Standard Arabic roots (`ar-TN` + `MSA`, `RTL` cursive ligature preservation, `ma ... -sh` circumfix negation, `n-` / `n- ... -u` Maghrebi framing, optional `harakat` short vowels, and Tunisian Arabizi digit decoding).

4. **`@helle/corpus` (`packages/corpus`)**
   Zod-validated linguistic corpus split at build time into modular Rolldown chunks (`helle-pack-de-verbs`, `helle-pack-de-course`, `helle-pack-de-lexicon`), keeping all production assets below `435 kB`.

5. **`@helle/learning-engine` (`packages/learning-engine`)**
   FSRS v5 (`ts-fsrs`) memory scheduling, 5-band SUBTLEX-DE placement calibration, 3-tier graduated output ladder, dynamic Dyslexia Confusion Graph, VanPatten OVS case decoding, and offline `Satzklammer` X-Ray scanning.

6. **`@helle/db` (`packages/db`)**
   `schemaVersion: 2` persistence layer isolating FSRS cards, confusion edges, and unit progression per target language (`languageProfiles.de`, `languageProfiles.fr`, `languageProfiles.ar`) with lossless `schemaVersion: 1 -> 2` migration and dual Web `localStorage` + native SQLite3 flushing.

7. **`@helle/ui` (`packages/ui`)**
   Warm Matte Paper reading surface (`#FAF8F5` Light / `#1E1E22` Dark), Apple macOS 27 HIG two-layer Liquid Glass navigation chrome (`:root[data-platform="macos"]`), Windows 11 Fluent 2 adaptation (`:root[data-platform="windows"]`), and `RTL` cursive Arabic typography safeguards.

8. **`@helle/platform` (`packages/platform`)**
   Dual-host `bridge-client.ts` dispatching transparently to macOS WebKit (`window.webkit.messageHandlers.helleBridge`) or Windows/macOS Tauri 2 (`window.__TAURI_INTERNALS__.invoke("helle_ipc", ...)`), speech synthesis/recognition adapter, BYOK AI composer, GitHub Releases SemVer update checker, and workspace controller.

9. **`apps/desktop-macos` and `apps/desktop-tauri`**
   - **`apps/desktop-macos`**: Native Swift 6 macOS host serving the compiled web bundle over `helle://app/index.html` (`WKURLSchemeHandler`), managing real 120Hz `HelleMainWindow.sendEvent(_:)` window dragging, native `NSMenu` shortcuts, `AVSpeechSynthesizer` boundary sync, `SFSpeechRecognizer`, macOS Keychain, and `SQLite3`.
   - **`apps/desktop-tauri`**: Cross-platform Tauri 2 Rust host targeting Windows 11 (`.msi` and `.exe` via Edge `WebView2`) and macOS, backed by bundled `rusqlite` SQLite3 (`learner_snapshots` binary-compatible with Swift), legacy JSON migration, private credential storage, external URL prefix allowlist, and `ureq` HTTPS AI completion.

## Mechanical Enforcement Gates

- **`scripts/build/verify-hygiene.ts`**: Fails CI on any forbidden mock (`vi.mock`, `vi.fn`, `page.route`, `mockall`), any em-dash or en-dash, any inline `style={{...}}`, any cross-feature or upward foundation import, any thin host shell (`apps/web/src`, `HelleMain.swift`, `main.rs`, `lib.rs`) exceeding `150` non-empty lines, or any SemVer drift across the 5 manifests (`package.json`, `codes.ts`, `Info.plist`, `tauri.conf.json`, `Cargo.toml`).
- **`packages/platform/src/ipc-and-config-parity.test.ts`**: Enforces 4-way parity (`Schema <-> TypeScript <-> Swift <-> Rust`) across all 16 IPC commands and shared host constants.
