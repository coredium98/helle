#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
APP_NAME="Helle"
OUT_DIR="${1:-${ROOT_DIR}/dist.noindex}"
APP_BUNDLE="${OUT_DIR}/${APP_NAME}.app"
CONTENTS_DIR="${APP_BUNDLE}/Contents"
MACOS_DIR="${CONTENTS_DIR}/MacOS"
RESOURCES_DIR="${CONTENTS_DIR}/Resources"

cd "${ROOT_DIR}"

echo "Building Helle modular web frontend..."
corepack pnpm build

echo "Building native Swift macOS host (release)..."
swift build -c release
BIN_DIR="$(swift build -c release --show-bin-path)"
BIN_PATH="${BIN_DIR}/${APP_NAME}"

rm -rf "${APP_BUNDLE}"
mkdir -p "${MACOS_DIR}" "${RESOURCES_DIR}/web"

cp "${BIN_PATH}" "${MACOS_DIR}/${APP_NAME}"
chmod +x "${MACOS_DIR}/${APP_NAME}"
APP_VERSION="$(node -p "require('${ROOT_DIR}/package.json').version")"
BUILD_NUMBER="$(node -p "const [ma,mi,pa]=require('${ROOT_DIR}/package.json').version.split('.').map(Number); ma*10000+mi*100+pa")"
cp "${ROOT_DIR}/apps/desktop-macos/Resources/Info.plist" "${CONTENTS_DIR}/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleShortVersionString ${APP_VERSION}" "${CONTENTS_DIR}/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleVersion ${BUILD_NUMBER}" "${CONTENTS_DIR}/Info.plist"
cp -R "${ROOT_DIR}/apps/web/dist/"* "${RESOURCES_DIR}/web/"

ICON_WORK_DIR="$(mktemp -d "${TMPDIR:-/tmp}/helle-icon.XXXXXX")"
trap 'rm -rf "${ICON_WORK_DIR}"' EXIT
ICONSET_DIR="${ICONSET_DIR_OVERRIDE:-${ICON_WORK_DIR}/AppIcon.iconset}"
mkdir -p "${ICONSET_DIR}"
swift "${ROOT_DIR}/scripts/build/generate-icon.swift" "${ICONSET_DIR}"
iconutil -c icns "${ICONSET_DIR}" -o "${RESOURCES_DIR}/AppIcon.icns"

codesign --force --deep --sign - "${APP_BUNDLE}" >/dev/null 2>&1
echo "Bundled native macOS application at ${APP_BUNDLE}"
