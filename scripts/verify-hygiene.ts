import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".turbo",
  "dist",
  "dist.noindex",
  ".build",
  ".swiftpm",
  "playwright-report",
  "test-results",
]);

const TEXT_EXTS = new Set([".ts", ".tsx", ".js", ".mjs", ".json", ".css", ".md", ".swift", ".yml"]);

const FOUNDATION_PACKAGES = new Set([
  "@helle/corpus",
  "@helle/i18n",
  "@helle/ui",
  "@helle/learning-engine",
  "@helle/db",
  "@helle/platform",
]);

const FEATURE_PACKAGES = new Set([
  "@helle/feature-morphology",
  "@helle/feature-berlin",
  "@helle/feature-practice",
  "@helle/feature-fluency",
]);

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

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const base = path.basename(file);
  if (base === ".DS_Store" || base.endsWith(".apkg")) {
    violations.push(`${rel}: forbidden binary or OS artifact in repository`);
    continue;
  }

  const ext = path.extname(file);
  if (!TEXT_EXTS.has(ext) || base === "pnpm-lock.yaml") continue;
  // Skip this hygiene script itself when scanning literal escape comments
  if (rel === "scripts/verify-hygiene.ts") continue;

  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    if (line.includes("\u2014") || line.includes("\u2013")) {
      violations.push(`${rel}:${idx + 1}: forbidden em-dash or en-dash character detected`);
    }
  });

  if (rel.startsWith("packages/") && (ext === ".ts" || ext === ".tsx")) {
    const pkgFolder = rel.split(path.sep)[1];
    const pkgName = `@helle/${pkgFolder}`;
    const importRegex = /from\s+["'](@helle\/[^"']+)["']/g;
    let match: RegExpExecArray | null;
    while ((match = importRegex.exec(content)) !== null) {
      const target = match[1]!;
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

if (violations.length > 0) {
  console.error("Repository hygiene and architectural boundary check failed:");
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(`Verified ${files.length} files: 0 dash violations, 0 boundary leaks.`);
