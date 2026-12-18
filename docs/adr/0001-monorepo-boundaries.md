# ADR 0001: Thin Apps and Vertical Feature Slices in a pnpm + Turborepo Monorepo

- Status: Accepted
- Date: 2026-12-18

## Context

Monolithic single-file frontends and flat technical-layer folders (`/components`, `/views`, `/services`) create tight coupling and regression risk across desktop and web targets.

## Decision

We organize Helle as a `pnpm` + `Turborepo` monorepo following three mechanically enforced rules:

1. `apps/web` and `apps/desktop` are thin host shells containing zero learning logic or domain data.
2. Foundation packages (`@helle/corpus`, `@helle/i18n`, `@helle/ui`, `@helle/learning-engine`, `@helle/db`, `@helle/platform`) expose typed public APIs and never import feature packages.
3. Product capabilities live in vertical feature packages (`@helle/feature-morphology`, `@helle/feature-berlin`, `@helle/feature-practice`, `@helle/feature-fluency`) that cannot cross-import each other.

## Consequences

Every algorithmic and linguistic invariant runs in fast `< 100ms` Node unit tests (`Vitest`), while UI and DOM collision invariants run in `Playwright` across both Web and the native Swift macOS host.
