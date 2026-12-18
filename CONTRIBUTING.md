# Contributing to Helle

Thank you for contributing to Helle.

## Development Workflow

1. Create a feature branch from `main` (never push directly to `main`).
2. Install workspace dependencies:

   ```bash
   corepack pnpm install
   ```

3. Run the full verification suite before opening a pull request:

   ```bash
   corepack pnpm check
   ```

   This runs Prettier formatting checks, ESLint monorepo boundary checks, hygiene verification, TypeScript typechecking, Vitest tests, and the production build.

4. For native macOS host changes (`apps/desktop/`):

   ```bash
   swift build -c release && swift test
   ```

## Architectural Boundaries

- Respect the vertical-slice dependency rules enforced in `tooling/eslint/index.mjs` and documented in `docs/adr/0001-monorepo-boundaries.md`.
- Keep all learner data local-first and preserve bilingual FR/EN i18n parity in `packages/i18n`.

## Versioning Policy (SemVer 2.0.0 and macOS Build Numbers)

Every Pull Request targeting `main` MUST increment the application version according to Semantic Versioning 2.0.0 (`MAJOR.MINOR.PATCH`) and Apple macOS `Info.plist` rules:

- `PATCH` (`1.2.0` -> `1.2.1`, `fix:` / `refactor:` / `perf:` / `chore:`): backwards-compatible bug fixes, corpus corrections, UI polish, or internal maintenance.
- `MINOR` (`1.1.0` -> `1.2.0`, `feat:`): backwards-compatible new user-facing features, new learning chapters, or new settings.
- `MAJOR` (`1.x.x` -> `2.0.0`, `feat!:` / `BREAKING CHANGE`): incompatible learner database schema changes or breaking architectural overhauls.
- Apple macOS dual-key contract: `CFBundleShortVersionString` holds `MAJOR.MINOR.PATCH` (digits and dots only, no pre-release suffixes), while `CFBundleVersion` holds the strictly monotonically increasing integer `MAJOR * 10000 + MINOR * 100 + PATCH`.

Always bump all manifests in lockstep with:

```bash
corepack pnpm version:bump <patch|minor|major>
```

CI blocks any Pull Request that fails to increment the version above `main`, and merging into `main` automatically packages `Helle.app` and publishes the new GitHub Release so installed apps receive an in-app update alert.
