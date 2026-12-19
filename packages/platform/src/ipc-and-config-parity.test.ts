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

function extractRustTauriBridgeCommands(rustSource: string): string[] {
  const fnIndex = rustSource.indexOf("async fn helle_ipc(");
  if (fnIndex < 0) {
    throw new Error("Could not locate helle_ipc in apps/desktop-tauri/src/lib.rs");
  }
  const matchIndex = rustSource.indexOf("match command.as_str()", fnIndex);
  const endIndex = rustSource.indexOf("pub fn run()", fnIndex);
  if (matchIndex < 0 || endIndex < 0) {
    throw new Error("Could not locate match command.as_str() block in lib.rs");
  }
  const matchSlice = rustSource.slice(matchIndex, endIndex);
  const commands = new Set<string>();
  for (const line of matchSlice.split("\n")) {
    if (!line.includes("=>") && !line.trim().startsWith('"')) continue;
    if (line.includes("=>") || line.includes("|")) {
      const armHead = line.split("=>")[0] ?? "";
      for (const m of armHead.matchAll(/"([a-zA-Z0-9_]+)"/g)) {
        if (m[1]) {
          commands.add(m[1]);
        }
      }
    }
  }
  return [...commands].sort();
}

describe("Canonical 4-way IPC command and shared configuration parity (Schema <-> TypeScript <-> Swift <-> Rust)", () => {
  it("keeps shared/schema/commands.json, HelleBridgeCommandMap, WebKitBridge.swift, and Tauri lib.rs 100% aligned", () => {
    const tsSource = fs.readFileSync(
      path.join(ROOT, "packages/platform/src/bridge-client.ts"),
      "utf8",
    );
    const swiftSource = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/WebKitBridge.swift"),
      "utf8",
    );
    const rustSource = fs.readFileSync(path.join(ROOT, "apps/desktop-tauri/src/lib.rs"), "utf8");

    const schemaCommands = [...HELLE_IPC_SCHEMA.commands].sort();
    const tsCommands = extractTypeScriptBridgeCommands(tsSource);
    const swiftCommands = extractSwiftBridgeCommands(swiftSource);
    const rustCommands = extractRustTauriBridgeCommands(rustSource);

    expect(schemaCommands.length).toBe(16);
    expect(tsCommands).toEqual(schemaCommands);
    expect(swiftCommands).toEqual(schemaCommands);
    expect(rustCommands).toEqual(schemaCommands);
  });

  it("keeps Swift, Rust, and Tauri host constants synchronized with shared/config/helle-defaults.json", () => {
    const swiftHost = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/VoiceAndStorageService.swift"),
      "utf8",
    );
    const swiftWindow = fs.readFileSync(
      path.join(ROOT, "apps/desktop-macos/Sources/HelleCore/WebKitBridge.swift"),
      "utf8",
    );
    const rustHost = fs.readFileSync(
      path.join(ROOT, "apps/desktop-tauri/src/core/host.rs"),
      "utf8",
    );
    const tauriConf = JSON.parse(
      fs.readFileSync(path.join(ROOT, "apps/desktop-tauri/tauri.conf.json"), "utf8"),
    ) as {
      identifier: string;
      app: {
        windows: Array<{ width: number; height: number; minWidth: number; minHeight: number }>;
      };
    };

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

    expect(rustHost).toContain(`"${HELLE_DEFAULTS.app.sqliteFilename}"`);
    expect(rustHost).toContain(`"${HELLE_DEFAULTS.app.storageFolderName}"`);
    expect(rustHost).toContain(`"${HELLE_DEFAULTS.ai.credentialService}"`);
    expect(rustHost).toContain(`"${HELLE_DEFAULTS.ai.credentialAccount}"`);
    expect(rustHost).toContain(`"${HELLE_DEFAULTS.audio.windowsVoiceSettingsUrl}"`);
    expect(rustHost).toContain(
      `AI_REQUEST_TIMEOUT_MS: u64 = ${HELLE_DEFAULTS.ai.requestTimeoutMs}`,
    );
    expect(rustHost).toContain(
      `WINDOW_INITIAL_WIDTH_PX: u32 = ${HELLE_DEFAULTS.window.initialWidthPx}`,
    );
    expect(rustHost).toContain(
      `WINDOW_INITIAL_HEIGHT_PX: u32 = ${HELLE_DEFAULTS.window.initialHeightPx}`,
    );
    expect(rustHost).toContain(`WINDOW_MIN_WIDTH_PX: u32 = ${HELLE_DEFAULTS.window.minWidthPx}`);
    expect(rustHost).toContain(`WINDOW_MIN_HEIGHT_PX: u32 = ${HELLE_DEFAULTS.window.minHeightPx}`);

    const mainWin = tauriConf.app.windows[0];
    expect(tauriConf.identifier).toBe(HELLE_DEFAULTS.app.identifier);
    expect(mainWin?.width).toBe(HELLE_DEFAULTS.window.initialWidthPx);
    expect(mainWin?.height).toBe(HELLE_DEFAULTS.window.initialHeightPx);
    expect(mainWin?.minWidth).toBe(HELLE_DEFAULTS.window.minWidthPx);
    expect(mainWin?.minHeight).toBe(HELLE_DEFAULTS.window.minHeightPx);
  });
});
