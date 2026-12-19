import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const ICON_GENERATOR_SWIFT = path.join(ROOT, "scripts", "build", "generate-icon.swift");
const TAURI_ICONS_DIR = path.join(ROOT, "apps", "desktop-tauri", "icons");

function packPngFramesIntoWindowsIco(
  frames: ReadonlyArray<{ size: number; pngBytes: Buffer }>,
): Buffer {
  const headerSize = 6;
  const dirEntrySize = 16;
  const directorySize = frames.length * dirEntrySize;
  const headerAndDir = Buffer.alloc(headerSize + directorySize);

  // ICONDIR header: reserved=0 (2B), type=1 icon (2B), count (2B)
  headerAndDir.writeUInt16LE(0, 0);
  headerAndDir.writeUInt16LE(1, 2);
  headerAndDir.writeUInt16LE(frames.length, 4);

  let dataOffset = headerSize + directorySize;
  frames.forEach((frame, idx) => {
    const entryOffset = headerSize + idx * dirEntrySize;
    const dimByte = frame.size >= 256 ? 0 : frame.size;
    headerAndDir.writeUInt8(dimByte, entryOffset);
    headerAndDir.writeUInt8(dimByte, entryOffset + 1);
    headerAndDir.writeUInt8(0, entryOffset + 2);
    headerAndDir.writeUInt8(0, entryOffset + 3);
    headerAndDir.writeUInt16LE(1, entryOffset + 4);
    headerAndDir.writeUInt16LE(32, entryOffset + 6);
    headerAndDir.writeUInt32LE(frame.pngBytes.length, entryOffset + 8);
    headerAndDir.writeUInt32LE(dataOffset, entryOffset + 12);
    dataOffset += frame.pngBytes.length;
  });

  return Buffer.concat([headerAndDir, ...frames.map((f) => f.pngBytes)]);
}

const tempIconset = fs.mkdtempSync(path.join(os.tmpdir(), "helle-iconset-"));
const iconsetDir = path.join(tempIconset, "AppIcon.iconset");
fs.mkdirSync(iconsetDir, { recursive: true });
fs.mkdirSync(TAURI_ICONS_DIR, { recursive: true });

try {
  execFileSync("swift", [ICON_GENERATOR_SWIFT, iconsetDir], { stdio: "inherit" });

  fs.copyFileSync(path.join(iconsetDir, "icon_32x32.png"), path.join(TAURI_ICONS_DIR, "32x32.png"));
  fs.copyFileSync(
    path.join(iconsetDir, "icon_128x128.png"),
    path.join(TAURI_ICONS_DIR, "128x128.png"),
  );
  fs.copyFileSync(
    path.join(iconsetDir, "icon_128x128@2x.png"),
    path.join(TAURI_ICONS_DIR, "128x128@2x.png"),
  );

  execFileSync(
    "iconutil",
    ["-c", "icns", iconsetDir, "-o", path.join(TAURI_ICONS_DIR, "icon.icns")],
    { stdio: "inherit" },
  );

  const icoBuffer = packPngFramesIntoWindowsIco([
    { size: 16, pngBytes: fs.readFileSync(path.join(iconsetDir, "icon_16x16.png")) },
    { size: 32, pngBytes: fs.readFileSync(path.join(iconsetDir, "icon_32x32.png")) },
    { size: 256, pngBytes: fs.readFileSync(path.join(iconsetDir, "icon_256x256.png")) },
  ]);
  fs.writeFileSync(path.join(TAURI_ICONS_DIR, "icon.ico"), icoBuffer);

  console.log(`Generated Tauri 2 macOS and Windows icons in ${TAURI_ICONS_DIR}`);
} finally {
  fs.rmSync(tempIconset, { recursive: true, force: true });
}
