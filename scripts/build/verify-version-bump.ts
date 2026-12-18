import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const baseRef = process.argv[2] ?? "origin/main";
const prTitle = (process.env.PR_TITLE ?? "").trim();

function parseSemver(version: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) {
    throw new Error(
      `Version "${version}" must follow strict SemVer MAJOR.MINOR.PATCH (e.g. 1.2.0).`,
    );
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])] as const;
}

function compareSemver(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
): number {
  if (a[0] !== b[0]) return a[0] - b[0];
  if (a[1] !== b[1]) return a[1] - b[1];
  return a[2] - b[2];
}

const headPkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
  version: string;
};

let basePkgText: string;
try {
  basePkgText = execFileSync("git", ["show", `${baseRef}:package.json`], {
    cwd: ROOT,
    encoding: "utf8",
  });
} catch (err) {
  console.error(`Unable to read ${baseRef}:package.json to verify PR version bump:`, err);
  process.exit(1);
}

const basePkg = JSON.parse(basePkgText) as { version: string };
const baseSemver = parseSemver(basePkg.version);
const headSemver = parseSemver(headPkg.version);

if (compareSemver(headSemver, baseSemver) <= 0) {
  console.error(
    `PR version gate failed: package.json version (${headPkg.version}) must be strictly greater than ${baseRef} (${basePkg.version}). Run "corepack pnpm version:bump <patch|minor|major>".`,
  );
  process.exit(1);
}

const isBreaking = /^[a-z]+(\([^)]+\))?!:/i.test(prTitle) || prTitle.includes("BREAKING CHANGE");
const isFeature = /^feat(\([^)]+\))?:/i.test(prTitle);

if (isBreaking && headSemver[0] <= baseSemver[0]) {
  console.error(
    `PR version gate failed: breaking PR "${prTitle}" requires a MAJOR version bump (${baseSemver[0] + 1}.0.0), found ${headPkg.version}.`,
  );
  process.exit(1);
}

if (!isBreaking && isFeature && headSemver[0] === baseSemver[0] && headSemver[1] <= baseSemver[1]) {
  console.error(
    `PR version gate failed: feature PR "${prTitle}" requires at least a MINOR version bump (${baseSemver[0]}.${baseSemver[1] + 1}.0), found ${headPkg.version}.`,
  );
  process.exit(1);
}

console.log(
  `PR SemVer increment verified: ${basePkg.version} -> ${headPkg.version}${prTitle ? ` (title: "${prTitle}")` : ""}.`,
);
