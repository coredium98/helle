.PHONY: dev build check test e2e lint format app clean

dev:
	corepack pnpm dev

build:
	corepack pnpm build
	swift build -c release

lint:
	corepack pnpm lint
	corepack pnpm typecheck

test:
	corepack pnpm test
	swift test

e2e:
	corepack pnpm test:e2e

check:
	corepack pnpm check
	swift build -c release
	swift test

format:
	corepack pnpm format

app:
	./scripts/build/bundle-app.sh

clean:
	swift package clean
	rm -rf dist dist.noindex .turbo
