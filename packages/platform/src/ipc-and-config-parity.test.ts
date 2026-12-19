import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HELLE_DEFAULTS, HELLE_IPC_SCHEMA } from "@helle/i18n";

const ROOT = path.resolve(import.meta.dirname, "../../..");

function extractTypeScriptBridgeCommands(tsSource: string): string[] {
  const match = tsSource.match(/export type HelleBridgeCommandMap = \{([\s\S]*?)\n\};/);
  if (!match?.[1]) {
    throw new Error("Could not locate HelleBridgeCommandMap in bridge-client.ts");
  }
  const commands: string[] = [];
  for (const line of match[1].split("\n")) {
    const m = line.match(/^\s{2}([a-zA-Z0-9_]+):\s*\{/);
    if (m?.[1]) {
      commands.push(m[1]);
    }
  }
  return commands.sort();
}

function extractSwiftBridgeCommands(swiftSource: string): string[] {
  const fnIndex = swiftSource.indexOf("func userContentController(");
  if (fnIndex < 0) {
    throw new Error("Could not locate userContentController in WebKitBridge.swift");
  }
  const bodySlice = swiftSource.slice(fnIndex);
  const commands = new Set<string>();
  for (const m of bodySlice.matchAll(/case "([a-zA-Z0-9_]+)":/g)) {
    if (m[1]) {
      commands.add(m[1]);
    }
  }
  return [...commands].sort();
}

describe("Canonical IPC command and shared configuration parity (Schema <-> TypeScript <-> Swift)", () => {
  it("keeps shared/schema/commands.json, HelleBridgeCommandMap, and WebKitBridge.swift 100% aligned", () => {
    const tsSource = fs.readFileSync(
      path.join(ROOT, "packages/platform/src/bridge-client.ts"),
      "utf8",
    );
    const swiftSource = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/WebKitBridge.swift"),
      "utf8",
    );

    const schemaCommands = [...HELLE_IPC_SCHEMA.commands].sort();
    const tsCommands = extractTypeScriptBridgeCommands(tsSource);
    const swiftCommands = extractSwiftBridgeCommands(swiftSource);

    expect(schemaCommands.length).toBe(16);
    expect(tsCommands).toEqual(schemaCommands);
    expect(swiftCommands).toEqual(schemaCommands);
  });

  it("keeps Swift host constants synchronized with shared/config/helle-defaults.json", () => {
    const swiftHost = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/VoiceAndStorageService.swift"),
      "utf8",
    );
    const swiftWindow = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/WebKitBridge.swift"),
      "utf8",
    );

    expect(swiftHost).toContain(`"${HELLE_DEFAULTS.app.sqliteFilename}"`);
    expect(swiftHost).toContain(`"${HELLE_DEFAULTS.app.storageFolderName}"`);
    expect(swiftHost).toContain(`"${HELLE_DEFAULTS.ai.credentialService}"`);
    expect(swiftHost).toContain(`"${HELLE_DEFAULTS.ai.credentialAccount}"`);
    expect(swiftHost).toContain(
      `windowInitialWidth: CGFloat = ${HELLE_DEFAULTS.window.initialWidthPx}`,
    );
    expect(swiftHost).toContain(
      `windowInitialHeight: CGFloat = ${HELLE_DEFAULTS.window.initialHeightPx}`,
    );
    expect(swiftHost).toContain(`windowMinWidth: CGFloat = ${HELLE_DEFAULTS.window.minWidthPx}`);
    expect(swiftHost).toContain(`windowMinHeight: CGFloat = ${HELLE_DEFAULTS.window.minHeightPx}`);
    expect(swiftWindow).toContain(
      `resizePerimeterPt: CGFloat = ${HELLE_DEFAULTS.window.resizePerimeterPx}`,
    );
    expect(swiftWindow).toContain(
      `trafficLightsClearanceWidthPt: CGFloat = ${HELLE_DEFAULTS.window.trafficLightsClearanceWidthPx}`,
    );
    expect(swiftWindow).toContain(
      `titlebarDragBandHeight: CGFloat = ${HELLE_DEFAULTS.window.topbarHeightPx}`,
    );
  });
});
