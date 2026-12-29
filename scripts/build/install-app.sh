#!/usr/bin/env bash
# Builds Helle and installs it in /Applications, or in the folder given as first argument.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
APP_NAME="Helle"
BUNDLE_ID="com.coredium98.helle"
INSTALL_DIR="$(cd "${1:-/Applications}" && pwd)"
TARGET_APP="${INSTALL_DIR}/${APP_NAME}.app"
LOCAL_APP="${ROOT_DIR}/dist.noindex/${APP_NAME}.app"
LSREGISTER="/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister"

STAGE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/helle-install.XXXXXX")"
INCOMING_APP="${INSTALL_DIR}/.${APP_NAME}.app.incoming"
trap 'rm -rf "${STAGE_DIR}" "${INCOMING_APP}"' EXIT

"${ROOT_DIR}/scripts/build/bundle-app.sh" "${STAGE_DIR}"

# Ask the running copies to quit, and wait. A signal would skip the last save of the learner's
# progress, so a copy that does not quit stops the installation instead of being killed.
CLOSED_COUNT="$(
  osascript -l JavaScript - "${BUNDLE_ID}" "${TARGET_APP}" "${LOCAL_APP}" <<'JXA'
ObjC.import("AppKit");

function run([bundleId, ...paths]) {
  const resolve = (path) => $(path).stringByResolvingSymlinksInPath.js;
  const wanted = new Set(paths.map(resolve));
  const running = $.NSRunningApplication.runningApplicationsWithBundleIdentifier(bundleId).js.filter(
    (app) => wanted.has(resolve(app.bundleURL.path.js)),
  );
  running.forEach((app) => app.terminate);
  const deadline = Date.now() + 15000;
  while (running.some((app) => !app.terminated)) {
    if (Date.now() > deadline) throw new Error("Helle did not quit. Close it, then try again.");
    $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.1));
  }
  return running.length;
}
JXA
)"

# Copy next to the target first, so an interrupted copy never leaves a partial app.
rm -rf "${INCOMING_APP}"
ditto "${STAGE_DIR}/${APP_NAME}.app" "${INCOMING_APP}"
rm -rf "${TARGET_APP}"
mv "${INCOMING_APP}" "${TARGET_APP}"

# Remove the local build: two copies would write to the same learner database.
if [[ -d "${LOCAL_APP}" ]]; then
  "${LSREGISTER}" -u "${LOCAL_APP}" >/dev/null 2>&1 || true
  rm -rf "${LOCAL_APP}"
fi
"${LSREGISTER}" -f "${TARGET_APP}"

echo "Installed ${TARGET_APP}"
if [[ "${CLOSED_COUNT}" -gt 0 ]]; then
  open "${TARGET_APP}"
fi
