.PHONY: dev build check test test-rust e2e lint format icons app dmg install clean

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
	mkdir -p apps/web/dist && cargo test --manifest-path apps/desktop-tauri/Cargo.toml

test-rust:
	mkdir -p apps/web/dist && cargo test --manifest-path apps/desktop-tauri/Cargo.toml

e2e:
	corepack pnpm test:e2e

check:
	corepack pnpm check
	swift build -c release
	swift test
	mkdir -p apps/web/dist && cargo test --manifest-path apps/desktop-tauri/Cargo.toml

format:
	corepack pnpm format

icons:
	corepack pnpm exec tsx scripts/build/generate-tauri-icons.ts

app:
	./scripts/build/bundle-app.sh

dmg:
	./scripts/build/package-dmg.sh

install:
	./scripts/build/install-app.sh

clean:
	swift package clean
	cargo clean --manifest-path apps/desktop-tauri/Cargo.toml
	rm -rf dist dist.noindex .turbo
