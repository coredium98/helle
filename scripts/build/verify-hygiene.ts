import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const MAX_THIN_SHELL_LOC = 150;

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".turbo",
  "dist",
  "dist.noindex",
  ".build",
  ".swiftpm",
  "target",
  "gen",
  "playwright-report",
  "test-results",
]);

const TEXT_EXTS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".json",
  ".css",
  ".md",
  ".swift",
  ".rs",
  ".toml",
  ".yml",
]);

const FOUNDATION_PACKAGES = new Set([
  "@helle/corpus",
  "@helle/i18n",
  "@helle/language-core",
  "@helle/ui",
  "@helle/learning-engine",
  "@helle/db",
  "@helle/importer-apkg",
  "@helle/platform",
]);

const FEATURE_PACKAGES = new Set([
  "@helle/feature-course",
  "@helle/feature-morphology",
  "@helle/feature-berlin",
  "@helle/feature-practice",
  "@helle/feature-fluency",
]);

const FORBIDDEN_MOCK_PATTERNS: ReadonlyArray<{ pattern: RegExp; label: string }> = [
  { pattern: /\bvi\.(mock|fn|spyOn|stubGlobal|hoisted)\s*\(/, label: "Vitest mock/spy API" },
  { pattern: /\bjest\.(mock|fn|spyOn)\s*\(/, label: "Jest mock/spy API" },
  { pattern: /\b(page|context)\.route\s*\(/, label: "Playwright network route mock" },
  { pattern: /\broute\.fulfill\s*\(/, label: "Playwright mocked route fulfillment" },
  { pattern: /\bfetchImpl\b/, label: "Mock fetch injection hook (fetchImpl)" },
  { pattern: /\bcreateMemoryDriver\b/, label: "Fake in-memory persistence driver" },
  { pattern: /from\s+["'](msw|nock|sinon)["']/, label: "Mocking library import" },
  { pattern: /\bmockall\b/, label: "Rust mockall crate" },
];

const violations: string[] = [];

function walk(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const files = walk(ROOT);
let webShellLoc = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const base = path.basename(file);
  if (base === ".DS_Store" || base.endsWith(".apkg")) {
    violations.push(`${rel}: forbidden binary or OS artifact in repository`);
    continue;
  }

  const ext = path.extname(file);
  if (!TEXT_EXTS.has(ext) || base === "pnpm-lock.yaml" || base === "Cargo.lock") continue;
  if (rel === "scripts/build/verify-hygiene.ts") continue;

  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");

  if (
    rel.startsWith(`apps${path.sep}web${path.sep}src${path.sep}`) &&
    (ext === ".ts" || ext === ".tsx")
  ) {
    webShellLoc += lines.filter((l) => l.trim().length > 0).length;
  }

  if (
    rel === path.join("apps", "desktop-macos", "Sources", "HelleApp", "HelleMain.swift") ||
    rel === path.join("apps", "desktop-tauri", "src", "main.rs") ||
    rel === path.join("apps", "desktop-tauri", "src", "lib.rs")
  ) {
    const shellLoc = lines.filter((l) => l.trim().length > 0).length;
    if (shellLoc >= MAX_THIN_SHELL_LOC) {
      violations.push(
        `${rel}: thin host shell exceeds ${MAX_THIN_SHELL_LOC} non-empty lines (${shellLoc})`,
      );
    }
  }

  lines.forEach((line, idx) => {
    if (line.includes("\u2014") || line.includes("\u2013")) {
      violations.push(`${rel}:${idx + 1}: forbidden em-dash or en-dash character detected`);
    }
    if (ext === ".tsx" && line.includes("style={{")) {
      violations.push(
        `${rel}:${idx + 1}: inline style={{...}} detected; move styling to @helle/ui tokens.css classes`,
      );
    }
    if (ext === ".ts" || ext === ".tsx" || ext === ".swift" || ext === ".rs") {
      for (const rule of FORBIDDEN_MOCK_PATTERNS) {
        if (rule.pattern.test(line)) {
          violations.push(
            `${rel}:${idx + 1}: forbidden mock construct (${rule.label}); test against real engines only`,
          );
        }
      }
    }
  });

  if (rel.startsWith("packages/") && (ext === ".ts" || ext === ".tsx")) {
    const pkgFolder = rel.split(path.sep)[1] ?? "";
    const pkgName = `@helle/${pkgFolder}`;
    const importRegex = /from\s+["'](@helle\/[^"']+)["']/g;
    for (const match of content.matchAll(importRegex)) {
      const target = match[1];
      if (!target) continue;
      if (target.includes("/src/")) {
        violations.push(
          `${rel}: deep internal import "${target}" violates public index.ts boundary`,
        );
      }
      if (FOUNDATION_PACKAGES.has(pkgName) && FEATURE_PACKAGES.has(target)) {
        violations.push(
          `${rel}: foundation package "${pkgName}" cannot import feature "${target}"`,
        );
      }
      if (FEATURE_PACKAGES.has(pkgName) && FEATURE_PACKAGES.has(target) && pkgName !== target) {
        violations.push(`${rel}: cross-feature import "${pkgName}" -> "${target}" is prohibited`);
      }
    }
  }
}

if (webShellLoc >= MAX_THIN_SHELL_LOC) {
  violations.push(
    `apps/web/src: thin host shell exceeds ${MAX_THIN_SHELL_LOC} non-empty lines (${webShellLoc})`,
  );
}

// Verify single-source SemVer across all 5 manifests (package.json, i18n codes.ts, Info.plist, tauri.conf.json, Cargo.toml)
const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
  version?: string;
};
const pkgVersion = rootPkg.version ?? "";
const semverMatch = /^(\d+)\.(\d+)\.(\d+)$/.exec(pkgVersion);
if (!semverMatch) {
  violations.push(`package.json: version "${pkgVersion}" must be strict MAJOR.MINOR.PATCH`);
} else {
  const expectedBuild = String(
    Number(semverMatch[1]) * 10000 + Number(semverMatch[2]) * 100 + Number(semverMatch[3]),
  );
  const codesText = fs.readFileSync(path.join(ROOT, "packages", "i18n", "src", "codes.ts"), "utf8");
  const codesMatch = /HELLE_APP_VERSION\s*=\s*"([^"]+)"/.exec(codesText);
  if (!codesMatch || codesMatch[1] !== pkgVersion) {
    violations.push(
      `packages/i18n/src/codes.ts: HELLE_APP_VERSION ("${codesMatch?.[1] ?? "missing"}") does not match package.json ("${pkgVersion}")`,
    );
  }
  const plistText = fs.readFileSync(
    path.join(ROOT, "apps", "desktop-macos", "Resources", "Info.plist"),
    "utf8",
  );
  const shortVerMatch = /<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/.exec(
    plistText,
  );
  const buildVerMatch = /<key>CFBundleVersion<\/key>\s*<string>([^<]+)<\/string>/.exec(plistText);
  if (!shortVerMatch || shortVerMatch[1] !== pkgVersion) {
    violations.push(
      `apps/desktop-macos/Resources/Info.plist: CFBundleShortVersionString ("${shortVerMatch?.[1] ?? "missing"}") does not match package.json ("${pkgVersion}")`,
    );
  }
  if (!buildVerMatch || buildVerMatch[1] !== expectedBuild) {
    violations.push(
      `apps/desktop-macos/Resources/Info.plist: CFBundleVersion ("${buildVerMatch?.[1] ?? "missing"}") must equal monotonic build ${expectedBuild} for v${pkgVersion}`,
    );
  }

  const tauriConf = JSON.parse(
    fs.readFileSync(path.join(ROOT, "apps", "desktop-tauri", "tauri.conf.json"), "utf8"),
  ) as { version?: string };
  if (tauriConf.version !== pkgVersion) {
    violations.push(
      `apps/desktop-tauri/tauri.conf.json: version ("${tauriConf.version ?? "missing"}") does not match package.json ("${pkgVersion}")`,
    );
  }

  const cargoToml = fs.readFileSync(path.join(ROOT, "apps", "desktop-tauri", "Cargo.toml"), "utf8");
  const cargoMatch = /^\[package\][\s\S]*?\nversion\s*=\s*"([^"]+)"/m.exec(cargoToml);
  if (!cargoMatch || cargoMatch[1] !== pkgVersion) {
    violations.push(
      `apps/desktop-tauri/Cargo.toml: version ("${cargoMatch?.[1] ?? "missing"}") does not match package.json ("${pkgVersion}")`,
    );
  }
}

if (violations.length > 0) {
  console.error("Repository hygiene and architectural boundary check failed:");
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(
  `Verified ${files.length} files: 0 dash violations, 0 inline styles, 0 mocks, 0 boundary leaks, 5-manifest SemVer OK, thin host shells OK (web=${webShellLoc} LOC).`,
);
