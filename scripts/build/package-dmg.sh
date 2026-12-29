#!/usr/bin/env bash
# Builds the files that people download for macOS: a drag-and-drop disk image, a zip archive for
# the update check of versions 1.9.0 and earlier, and their checksums.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
APP_NAME="Helle"
mkdir -p "${1:-${ROOT_DIR}/dist.noindex}"
# Absolute path: bundle-app.sh changes the working directory.
OUT_DIR="$(cd "${1:-${ROOT_DIR}/dist.noindex}" && pwd)"

APP_BUNDLE="${OUT_DIR}/${APP_NAME}.app"
DMG_NAME="${APP_NAME}-macOS-arm64.dmg"
ZIP_NAME="${APP_NAME}-macOS-arm64.zip"
CHECKSUM_NAME="SHA256SUMS-macos.txt"

"${ROOT_DIR}/scripts/build/bundle-app.sh" "${OUT_DIR}"

# The file names promise Apple silicon, so a build from another machine must not reuse them.
ARCHS="$(lipo -archs "${APP_BUNDLE}/Contents/MacOS/${APP_NAME}")"
if [[ "${ARCHS}" != "arm64" ]]; then
  echo "ERROR: expected an arm64 build, found: ${ARCHS}" >&2
  exit 1
fi

STAGE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/helle-dmg.XXXXXX")"
trap 'rm -rf "${STAGE_DIR}"' EXIT
ditto "${APP_BUNDLE}" "${STAGE_DIR}/${APP_NAME}.app"
ln -s /Applications "${STAGE_DIR}/Applications"

cd "${OUT_DIR}"
rm -f "${DMG_NAME}" "${ZIP_NAME}" "${CHECKSUM_NAME}"
hdiutil create -volname "${APP_NAME}" -srcfolder "${STAGE_DIR}" -ov -format UDZO "${DMG_NAME}" >/dev/null
ditto -c -k --sequesterRsrc --keepParent "${APP_NAME}.app" "${ZIP_NAME}"
shasum -a 256 "${DMG_NAME}" "${ZIP_NAME}" >"${CHECKSUM_NAME}"

echo "Packaged macOS files in ${OUT_DIR}:"
cat "${CHECKSUM_NAME}"
