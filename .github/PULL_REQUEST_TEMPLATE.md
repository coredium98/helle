## Summary

- What changed and why?

## Verification

- [ ] `corepack pnpm format:check` passes on the final commit
- [ ] `corepack pnpm check` passes (ESLint boundaries, hygiene, TypeScript, Vitest, build)
- [ ] `swift test` passes (when touching `apps/desktop/`)
- [ ] Bilingual FR/EN i18n parity preserved
- [ ] Version incremented via `corepack pnpm version:bump <patch|minor|major>`
