import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const PACKAGE_JSON_PATH = path.join(ROOT, "package.json");
const I18N_CODES_PATH = path.join(ROOT, "packages", "i18n", "src", "codes.ts");
const INFO_PLIST_PATH = path.join(ROOT, "apps", "desktop-macos", "Resources", "Info.plist");
const TAURI_CONF_PATH = path.join(ROOT, "apps", "desktop-tauri", "tauri.conf.json");
const CARGO_TOML_PATH = path.join(ROOT, "apps", "desktop-tauri", "Cargo.toml");

type BumpKind = "major" | "minor" | "patch";

function parseSemver(version: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) {
    throw new Error(`Invalid strict MAJOR.MINOR.PATCH version: "${version}"`);
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])] as const;
}

export function computeMacBuildNumber(version: string): number {
  const [major, minor, patch] = parseSemver(version);
  return major * 10000 + minor * 100 + patch;
}

function resolveTargetVersion(current: string, arg: string): string {
  const [major, minor, patch] = parseSemver(current);
  if (arg === "major") return `${major + 1}.0.0`;
  if (arg === "minor") return `${major}.${minor + 1}.0`;
  if (arg === "patch") return `${major}.${minor}.${patch + 1}`;
  parseSemver(arg);
  return arg.trim();
}

const rawArg = (process.argv[2] ?? "").trim() as BumpKind | string;
if (!rawArg) {
  console.error("Usage: corepack pnpm version:bump <patch|minor|major|X.Y.Z>");
  process.exit(1);
}

const pkgRaw = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8")) as {
  version: string;
  [k: string]: unknown;
};
const nextVersion = resolveTargetVersion(pkgRaw.version, rawArg);
const nextBuildNumber = computeMacBuildNumber(nextVersion);

// 1. Update root package.json
pkgRaw.version = nextVersion;
fs.writeFileSync(PACKAGE_JSON_PATH, `${JSON.stringify(pkgRaw, null, 2)}\n`, "utf8");

// 2. Update packages/i18n/src/codes.ts
const codesContent = fs.readFileSync(I18N_CODES_PATH, "utf8");
const updatedCodes = codesContent.replace(
  /export const HELLE_APP_VERSION = "[^"]+" as const;/,
  `export const HELLE_APP_VERSION = "${nextVersion}" as const;`,
);
fs.writeFileSync(I18N_CODES_PATH, updatedCodes, "utf8");

// 3. Update apps/desktop-macos/Resources/Info.plist (CFBundleShortVersionString & monotonic CFBundleVersion)
const plistContent = fs.readFileSync(INFO_PLIST_PATH, "utf8");
const updatedPlist = plistContent
  .replace(
    /(<key>CFBundleShortVersionString<\/key>\s*<string>)[^<]+(<\/string>)/,
    `$1${nextVersion}$2`,
  )
  .replace(/(<key>CFBundleVersion<\/key>\s*<string>)[^<]+(<\/string>)/, `$1${nextBuildNumber}$2`);
fs.writeFileSync(INFO_PLIST_PATH, updatedPlist, "utf8");

// 4. Update apps/desktop-tauri/tauri.conf.json
const tauriConf = JSON.parse(fs.readFileSync(TAURI_CONF_PATH, "utf8")) as {
  version: string;
  [k: string]: unknown;
};
tauriConf.version = nextVersion;
fs.writeFileSync(TAURI_CONF_PATH, `${JSON.stringify(tauriConf, null, 2)}\n`, "utf8");

// 5. Update apps/desktop-tauri/Cargo.toml [package] version
const cargoContent = fs.readFileSync(CARGO_TOML_PATH, "utf8");
const updatedCargo = cargoContent.replace(
  /^(\[package\][\s\S]*?\nversion\s*=\s*")[^"]+(")/m,
  `$1${nextVersion}$2`,
);
fs.writeFileSync(CARGO_TOML_PATH, updatedCargo, "utf8");

console.log(
  `Bumped Helle version: ${nextVersion} (macOS CFBundleVersion build ${nextBuildNumber}) across all 5 manifests (package.json, @helle/i18n, Info.plist, tauri.conf.json, Cargo.toml).`,
);
