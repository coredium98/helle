# Changelog

All notable changes to Helle are documented in this file.

## [Unreleased]

## [1.2.0] - 2026-12-18

### Added

- In-app version display in Settings and sidebar, automatic and manual GitHub Releases update checker with SemVer comparison, and non-intrusive macOS update alert banner.
- Lockstep SemVer 2.0.0 + monotonic macOS `CFBundleVersion` bumper (`corepack pnpm version:bump`), CI Pull Request version-increment gate, and automatic GitHub Release + `Helle.app` zip publishing on merge to `main`.
- Enterprise repository governance (`CONTRIBUTING.md`, `SECURITY.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/dependabot.yml`, `markdownlint` CI check, and `.github/workflows/release.yml`).
- Clean separation of `scripts/build/` (permanent build & hygiene tooling) and `scripts/etl/` (corpus ingestion utilities).

## [1.1.0] - 2026-12-18

### Added

- Initial public release of the Helle monorepo (`pnpm` + `Turborepo` + Swift 6 macOS host) grounded in Paul Nation's Four Strands, FSRS v5 scheduling, and dyslexia cognitive ergonomics.
