# Contributing to Helle

Thank you for contributing to Helle.

## Development Workflow

1. Create a feature branch from `main` (never push directly to `main`).
2. Install workspace dependencies:

   ```bash
   corepack pnpm install
   ```

3. Run the web and package verification suite before opening a pull request:

   ```bash
   corepack pnpm check
   corepack pnpm test:e2e
   ```

   This runs Prettier formatting checks, ESLint monorepo boundary checks, 5-manifest SemVer and zero-mock hygiene verification, TypeScript typechecking, Vitest tests (including 4-way IPC parity), production Rolldown chunk builds, and real Playwright E2E DOM geometry tests.

4. For native macOS Swift host changes (`apps/desktop-macos/`):

   ```bash
   swift build -c release && swift test
   ```

5. For cross-platform Windows 11 / Tauri 2 Rust host changes (`apps/desktop-tauri/`):

   ```bash
   mkdir -p apps/web/dist && cargo test --manifest-path apps/desktop-tauri/Cargo.toml
   ```

## Architectural Boundaries and Shared Contracts

- Respect the vertical-slice dependency rules enforced in `tooling/eslint/index.mjs` and documented in [docs/architecture.md](docs/architecture.md) and [docs/adr/0001-monorepo-boundaries.md](docs/adr/0001-monorepo-boundaries.md).
- Any addition or change to native IPC commands must update `shared/schema/commands.json`, `packages/platform/src/bridge-client.ts`, `apps/desktop-macos/Sources/HelleCore/WebKitBridge.swift`, `apps/desktop-tauri/src/lib.rs`, and [docs/ipc-protocol.md](docs/ipc-protocol.md) together.
- Keep all learner data local-first (`schemaVersion: 2` per-language profiles) and preserve bilingual FR/EN i18n parity in `packages/i18n`.

## Versioning Policy (SemVer 2.0.0 Across All 5 Manifests)

Every Pull Request targeting `main` MUST increment the application version according to Semantic Versioning 2.0.0 (`MAJOR.MINOR.PATCH`) across all five manifests in lockstep (`package.json`, `packages/i18n/src/codes.ts`, `apps/desktop-macos/Resources/Info.plist`, `apps/desktop-tauri/tauri.conf.json`, and `apps/desktop-tauri/Cargo.toml`):

- `PATCH` (`1.8.0` -> `1.8.1`, `fix:` / `refactor:` / `perf:` / `chore:`): backwards-compatible bug fixes, corpus corrections, UI polish, or internal maintenance.
- `MINOR` (`1.7.0` -> `1.8.0`, `feat:`): backwards-compatible new user-facing features, new language packs, new learning chapters, or new settings.
- `MAJOR` (`1.x.x` -> `2.0.0`, `feat!:` / `BREAKING CHANGE`): incompatible learner database schema changes or breaking architectural overhauls.
- Apple macOS dual-key contract: `CFBundleShortVersionString` holds `MAJOR.MINOR.PATCH`, while `CFBundleVersion` holds the strictly monotonically increasing integer `MAJOR * 10000 + MINOR * 100 + PATCH`.

Always bump all 5 manifests in lockstep with:

```bash
corepack pnpm version:bump <patch|minor|major>
```

CI blocks any Pull Request that fails to increment the version above `main`, and merging into `main` builds the macOS disk image and the Windows 11 Tauri 2 installers (`.exe` and `.msi`), then publishes them together as a new GitHub Release so installed apps receive an in-app update alert. If either build fails, nothing is published. To test the installers before merging, start the `Release (macOS & Windows)` workflow by hand on your branch: it builds the files without publishing them.
