import {
  HELLE_DEFAULTS,
  HOST_PLATFORM_CODES,
  type HostPlatformCode,
  type UiLocale,
} from "@helle/i18n";

export interface TitlebarHitRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HostBootstrapPayload {
  platform?: HostPlatformCode;
  hasPremiumGermanVoice?: boolean;
  hasPremiumVoice?: boolean;
  activeVoiceName?: string;
  hasKeychainApiKey?: boolean;
  hasStoredApiCredential?: boolean;
  supportsSpeechRecognition?: boolean;
  savedSnapshotJson?: string | null;
}

export type HelleBridgeCommandMap = {
  getHostBootstrap: {
    payload?: Record<string, never>;
    result: HostBootstrapPayload;
  };
  persistSnapshot: {
    payload: { payloadJson: string };
    result: { ok: boolean };
  };
  syncAppearance: {
    payload: {
      theme: "paper-light" | "slate-dark";
      locale: UiLocale;
      targetLanguage?: string;
    };
    result: { ok: boolean };
  };
  syncTitlebarHitRegions: {
    payload: { dragBandHeight: number; interactiveRects: TitlebarHitRect[] };
    result: { ok: boolean };
  };
  beginWindowDrag: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  zoomWindow: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  performWindowClose: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  speakText: {
    payload: { text: string; rate: number; langBcp47: string };
    result: { ok: boolean };
  };
  stopSpeaking: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  startSpeechRecognition: {
    payload: { langBcp47: string };
    result: { ok: boolean };
  };
  stopSpeechRecognition: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  openVoiceSettings: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  openExternalUrl: {
    payload: { url: string };
    result: { ok: boolean };
  };
  saveApiCredential: {
    payload: { apiKey: string };
    result: { ok: boolean };
  };
  clearApiCredential: {
    payload?: Record<string, never>;
    result: { ok: boolean };
  };
  completeAiJsonPrompt: {
    payload: { requestId: string; prompt: string };
    result: { jsonText: string | null };
  };
};

export type HelleBridgeCommandName = keyof HelleBridgeCommandMap;

export interface NativeHostGlobals {
  helleNativeStatus?: HostBootstrapPayload;
  helleNativeSnapshot?: string;
  webkit?: {
    messageHandlers?: {
      helleBridge?: {
        postMessage: (msg: unknown) => void;
      };
    };
  };
  __TAURI_INTERNALS__?: {
    invoke: (cmd: string, args?: Record<string, unknown>) => Promise<unknown>;
  };
}

export function getNativeHostGlobals(): NativeHostGlobals {
  return globalThis as unknown as NativeHostGlobals;
}

export function detectHostPlatform(): HostPlatformCode {
  const win = getNativeHostGlobals();
  if (win.helleNativeStatus?.platform) {
    return win.helleNativeStatus.platform;
  }
  if (win.webkit?.messageHandlers?.helleBridge) {
    return HOST_PLATFORM_CODES.MACOS;
  }
  if (win.__TAURI_INTERNALS__) {
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    return /Mac|Darwin/i.test(ua) ? HOST_PLATFORM_CODES.MACOS : HOST_PLATFORM_CODES.WINDOWS;
  }
  return HOST_PLATFORM_CODES.WEB;
}

export function isNativeDesktopHost(): boolean {
  const win = getNativeHostGlobals();
  return Boolean(
    win.helleNativeStatus || win.webkit?.messageHandlers?.helleBridge || win.__TAURI_INTERNALS__,
  );
}

/** Backwards-compatible alias for `isNativeDesktopHost`. */
export const isNativeMacHost = isNativeDesktopHost;

export function postNativeBridgeCommand<K extends HelleBridgeCommandName>(
  command: K,
  payload?: HelleBridgeCommandMap[K]["payload"],
): boolean {
  const win = getNativeHostGlobals();
  const webkitBridge = win.webkit?.messageHandlers?.helleBridge;
  if (webkitBridge) {
    webkitBridge.postMessage(
      payload !== undefined ? { command, action: command, payload } : { command, action: command },
    );
    return true;
  }
  if (win.__TAURI_INTERNALS__) {
    void win.__TAURI_INTERNALS__.invoke("helle_ipc", {
      command,
      payload: (payload ?? {}) as Record<string, unknown>,
    });
    return true;
  }
  return false;
}

export async function invokeNativeBridgeCommand<K extends HelleBridgeCommandName>(
  command: K,
  payload?: HelleBridgeCommandMap[K]["payload"],
): Promise<HelleBridgeCommandMap[K]["result"] | null> {
  const win = getNativeHostGlobals();
  if (win.__TAURI_INTERNALS__) {
    const result = await win.__TAURI_INTERNALS__.invoke("helle_ipc", {
      command,
      payload: (payload ?? {}) as Record<string, unknown>,
    });
    return result as HelleBridgeCommandMap[K]["result"];
  }
  if (win.webkit?.messageHandlers?.helleBridge) {
    win.webkit.messageHandlers.helleBridge.postMessage(
      payload !== undefined ? { command, action: command, payload } : { command, action: command },
    );
    return null;
  }
  return null;
}

export function syncNativeWindowChrome(options: {
  theme: "paper-light" | "slate-dark";
  locale: UiLocale;
  targetLanguage?: string;
}): void {
  postNativeBridgeCommand("syncAppearance", options);
}

const TITLEBAR_INTERACTIVE_SELECTOR = [
  "button",
  "input",
  "select",
  "textarea",
  "a[href]",
  '[role="button"]',
  '[role="separator"]',
  ".helle-glass-capsule",
  ".helle-split-handle",
  ".helle-modal-backdrop",
  ".helle-settings-sheet",
  ".helle-spotlight-sheet",
].join(", ");

export function syncNativeTitlebarHitRegions(dragBandHeight?: number): TitlebarHitRect[] {
  if (typeof document === "undefined") return [];
  const toolbarEl = document.querySelector<HTMLElement>(".helle-toolbar");
  const measuredToolbarBottom = toolbarEl
    ? Math.round(toolbarEl.getBoundingClientRect().bottom)
    : 0;
  const minStripHeight = HELLE_DEFAULTS.window.trafficLightsClearanceHeightPx;
  const resolvedBandHeight =
    dragBandHeight ??
    (measuredToolbarBottom > minStripHeight
      ? measuredToolbarBottom
      : HELLE_DEFAULTS.window.topbarHeightPx);

  const elements = document.querySelectorAll<HTMLElement>(TITLEBAR_INTERACTIVE_SELECTOR);
  const interactiveRects: TitlebarHitRect[] = [];

  for (const el of elements) {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    if (rect.top >= resolvedBandHeight + 4 || rect.bottom <= 0) continue;
    interactiveRects.push({
      x: Math.round(rect.left),
      y: Math.round(rect.top),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    });
  }

  if (detectHostPlatform() === HOST_PLATFORM_CODES.MACOS) {
    postNativeBridgeCommand("syncTitlebarHitRegions", {
      dragBandHeight: resolvedBandHeight,
      interactiveRects,
    });
  }
  return interactiveRects;
}

export function requestNativeWindowClose(): boolean {
  return postNativeBridgeCommand("performWindowClose");
}

export function triggerNativeWindowDrag(isDoubleClick = false): void {
  postNativeBridgeCommand(isDoubleClick ? "zoomWindow" : "beginWindowDrag");
}

export function saveSystemApiCredential(apiKey: string): boolean {
  const trimmed = apiKey.trim();
  if (!trimmed) return false;
  const sent = postNativeBridgeCommand("saveApiCredential", { apiKey: trimmed });
  if (sent) {
    const win = getNativeHostGlobals();
    if (win.helleNativeStatus) {
      win.helleNativeStatus.hasStoredApiCredential = true;
      win.helleNativeStatus.hasKeychainApiKey = true;
    }
  }
  return sent;
}

export function clearSystemApiCredential(): boolean {
  const sent = postNativeBridgeCommand("clearApiCredential");
  if (sent) {
    const win = getNativeHostGlobals();
    if (win.helleNativeStatus) {
      win.helleNativeStatus.hasStoredApiCredential = false;
      win.helleNativeStatus.hasKeychainApiKey = false;
    }
  }
  return sent;
}

export const saveKeychainApiKey = saveSystemApiCredential;
export const clearKeychainApiKey = clearSystemApiCredential;

export function downloadTextFile(filename: string, mimeType: string, content: string): void {
  if (typeof document === "undefined" || typeof Blob === "undefined") return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
