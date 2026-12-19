# ADR 0003: Dual-Host Desktop Architecture (Native Swift 6 on macOS and Tauri 2 Rust on Windows 11)

## Status

Accepted

## Context

Helle began as a native Swift 6 macOS application (`apps/desktop-macos`) hosting a modular React 19 + TypeScript frontend over an internal `helle://app/index.html` scheme with zero localhost ports. Expanding Helle to Windows 11 requires sharing 100% of the learning engine, dyslexia ergonomics, and multilingual UI while keeping memory overhead low (~40 MB RAM instead of Electron's bundled Chromium footprint) and respecting each operating system's native interaction conventions.

## Decision

1. **Preserve Native Swift 6 on macOS (`apps/desktop-macos`)**:
   Retain direct AppKit and Apple framework integration on macOS: `HelleMainWindow.sendEvent(_:)` 120Hz titlebar dragging, localized 6-menu `NSMenu` bar, `AVSpeechSynthesizer` character-range boundary callbacks, on-device `SFSpeechRecognizer`, macOS Keychain storage, and `WKURLSchemeHandler`.
2. **Add Tauri 2 Rust Host for Windows 11 and Cross-Platform Parity (`apps/desktop-tauri`)**:
   Implement all 16 canonical commands in Rust (`helle_ipc`) using bundled `rusqlite` SQLite3 (`helle-state.sqlite` with the identical `learner_snapshots` schema), legacy JSON migration, private `%APPDATA%\Helle` credential storage, `ms-settings:speech` voice launcher, strict GitHub release URL prefix validation, and `ureq` JSON completions, packaged as native Windows 11 `.msi` and `.exe` installers using Edge `WebView2`.
3. **Adapt Platform Chrome via `data-platform` (`macos` vs `windows`)**:
   - **macOS (`Apple HIG`)**: `SF Pro` / `SF Mono`, `78px` traffic-light clearance, Liquid Glass capsules, and `⌘` shortcut badges (`⌘K`, `⌘,`, `⌘1..9`).
   - **Windows 11 (`Fluent 2`)**: `Segoe UI Variable` / `Cascadia Code`, `0px` leading traffic-light inset (native right-side Windows caption buttons), Fluent 2 Windows Blue accents (`#0067C0` / `#60CDFF`), `6px`/`10px` radii, and `Ctrl` shortcut badges (`Ctrl+K`, `Ctrl+,`, `Ctrl+1..9`).
4. **Enforce 4-Way Contract and 5-Manifest SemVer Parity in CI**:
   `ipc-and-config-parity.test.ts` mechanically verifies `shared/schema/commands.json` and `shared/config/helle-defaults.json` across Schema, TypeScript, Swift, and Rust, while GitHub Actions CI runs `ubuntu-latest` (Web + Playwright E2E), `macos-15` (Swift 6 + Rust), and `windows-latest` (Rust).

## Consequences

- Zero UI or learning-engine duplication across macOS, Windows 11, and Web.
- Any drift in IPC command names, window geometry constants, or SemVer manifests breaks CI immediately before merge.
