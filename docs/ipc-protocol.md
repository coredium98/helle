# IPC Protocol

The React 19 UI (`@helle/platform`) and the two native desktop hosts (macOS Swift 6 `WKWebView` in `apps/desktop-macos` and Windows 11 / cross-platform Tauri 2 Rust in `apps/desktop-tauri`) communicate over a single typed JSON command contract paired with DOM `CustomEvent` push notifications.

The canonical contract lives in `shared/schema/commands.json` and is mechanically verified on every build by `packages/platform/src/ipc-and-config-parity.test.ts` across all four layers: JSON Schema, TypeScript (`HelleBridgeCommandMap`), Swift (`WebKitBridge.swift`), and Rust (`apps/desktop-tauri/src/lib.rs`).

## Transport Bindings

- **macOS Swift 6 (`WKWebView`)**:
  - Web -> Native: `window.webkit.messageHandlers.helleBridge.postMessage({ command, payload })`
  - Bootstrap at document start (`WKUserScript`): sets `window.helleNativeStatus` and `window.helleNativeSnapshot` before React mounts so initial persistence hydration is synchronous and flicker-free.
- **Windows 11 / Cross-Platform (`Tauri 2` + `WebView2`)**:
  - Web -> Native: `window.__TAURI_INTERNALS__.invoke("helle_ipc", { command, payload })`
  - Bootstrap on page load (`Builder::on_page_load`): injects `window.helleNativeStatus` and `window.helleNativeSnapshot` from `helle-state.sqlite` (`%APPDATA%\Helle\helle-state.sqlite` on Windows 11).

## Canonical Commands (16)

| Command                  | Payload                                                                   | Purpose                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `getHostBootstrap`       | `{}`                                                                      | Requests current voice, platform, and credential availability status                                                     |
| `persistSnapshot`        | `{ payloadJson: string }`                                                 | Upserts the serialized `schemaVersion: 2` snapshot into `learner_snapshots` (`singleton_id = 1`) in `helle-state.sqlite` |
| `syncAppearance`         | `{ theme: "paper-light" \| "slate-dark", locale: "fr" \| "en" }`          | Synchronizes native window chrome theme (`NSAppearance` / Tauri `Theme`) and localized menu bar                          |
| `syncTitlebarHitRegions` | `{ dragBandHeight: number, interactiveRects: TitlebarInteractiveRect[] }` | Updates interactive toolbar Exclusion rects inside the `56px` top window drag band                                       |
| `beginWindowDrag`        | `{}`                                                                      | Initiates native OS window move (`HelleMainWindow.beginChromeDrag()` / Tauri `window.start_dragging()`)                  |
| `zoomWindow`             | `{}`                                                                      | Triggers platform titlebar double-click zoom (`performTitlebarDoubleClickAction()` / `maximize` toggle)                  |
| `performWindowClose`     | `{}`                                                                      | Closes the native desktop window (`performClose` / `window.close()`)                                                     |
| `speakText`              | `{ text: string, rate: number, langBcp47?: string }`                      | Speaks target-language text via `AVSpeechSynthesizer` on macOS (or Chromium Web Speech neural voices on WebView2)        |
| `stopSpeaking`           | `{}`                                                                      | Cancels active native speech synthesis immediately                                                                       |
| `startSpeechRecognition` | `{ langBcp47?: string }`                                                  | Starts on-device speech recognition (`SFSpeechRecognizer` / Web Speech STT)                                              |
| `stopSpeechRecognition`  | `{}`                                                                      | Stops active speech recognition                                                                                          |
| `openVoiceSettings`      | `{}`                                                                      | Opens OS neural voice settings (`SpokenContent` on macOS, `ms-settings:speech` on Windows 11)                            |
| `openExternalUrl`        | `{ url: string }`                                                         | Opens an external URL strictly validated against `https://github.com/coredium98/helle/`                                  |
| `saveApiCredential`      | `{ apiKey: string }`                                                      | Stores the optional BYOK API key in macOS Keychain or private AppData credential store                                   |
| `clearApiCredential`     | `{}`                                                                      | Deletes the stored BYOK API key                                                                                          |
| `completeAiJsonPrompt`   | `{ requestId: string, prompt: string }`                                   | Executes a JSON-mode AI completion using the stored credential without exposing the secret to WebView JS                 |

## Host Push Events (5)

Native hosts push asynchronous updates into the WebView via `window.dispatchEvent(new CustomEvent(name, { detail }))`:

| Event Name            | Detail Shape                                                  | Trigger                                                                                                           |
| --------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `helle:hostBootstrap` | `HostBootstrapStatus`                                         | Reply to `getHostBootstrap`                                                                                       |
| `helle:command`       | `string`                                                      | Native macOS Menu Bar shortcut selection (`openSettings`, `checkUpdates`, `strand1`..`strand9`, `closeOrDismiss`) |
| `helle:ttsBoundary`   | `{ charIndex?: number, done?: boolean }`                      | Word/syllable character boundary callback from `AVSpeechSynthesizerDelegate`                                      |
| `helle:speechResult`  | `{ transcript?: string, isFinal?: boolean, error?: boolean }` | Live and final transcript updates from `SFSpeechRecognizer`                                                       |
| `helle:aiCompletion`  | `{ requestId: string, jsonText: string \| null }`             | Completion result for `completeAiJsonPrompt`                                                                      |
