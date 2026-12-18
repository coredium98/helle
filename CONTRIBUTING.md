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
