import { z } from "zod";
import {
  DERIVED_VERB_BY_ID,
  formatSyllableDisplay,
  NOUN_BY_ID,
  VERB_ROOT_BY_ID,
  type DerivedVerb,
} from "@helle/corpus";
import {
  HELLE_APP_VERSION,
  HELLE_LATEST_RELEASE_API_URL,
  HELLE_RELEASES_URL,
  SPEECH_RECOGNITION_CODES,
  translate,
  UPDATE_STATUS_CODES,
  VOICE_STATUS_CODES,
  type SpeechRecognitionCode,
  type UiLocale,
  type UpdateStatusCode,
  type VoiceStatusCode,
} from "@helle/i18n";
import { analyzeGermanSentence } from "@helle/learning-engine";

export { formatSyllableDisplay };
export * from "./controller";

const MACOS_SPOKEN_CONTENT_URL =
  "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent";
const DEFAULT_OLLAMA_ENDPOINT = "http://127.0.0.1:11434/api/generate";
const DEFAULT_OLLAMA_MODEL = "llama3.2";
const AI_REQUEST_TIMEOUT_MS = 8000;
const GERMAN_LOCALE_CODE = "de-DE";
const PREMIUM_VOICE_REGEX = /premium|enhanced|siri|neural|natural|petra/i;
const KARAOKE_BASE_CHAR_MS = 68;
const KARAOKE_MIN_RATE = 0.5;
const KARAOKE_MIN_SYLLABLE_MS = 135;
const KARAOKE_RESET_PADDING_MS = 160;

export interface VoiceEnvironmentReport {
  statusCode: VoiceStatusCode;
  voiceName: string;
  isNativeBridge: boolean;
  hasKeychainApiKey: boolean;
  supportsSpeechRecognition: boolean;
}

interface NativeStatusPayload {
  hasPremiumGermanVoice?: boolean;
  activeVoiceName?: string;
  hasKeychainApiKey?: boolean;
  supportsSpeechRecognition?: boolean;
}

interface WebSpeechRecognitionAlternative {
  transcript: string;
}

interface WebSpeechRecognitionResultItem {
  isFinal: boolean;
  0?: WebSpeechRecognitionAlternative;
}

interface WebSpeechRecognitionEvent {
  results: ArrayLike<WebSpeechRecognitionResultItem>;
}

interface WebSpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: WebSpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface NativeHostWindow {
  helleNativeStatus?: NativeStatusPayload;
  SpeechRecognition?: new () => WebSpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => WebSpeechRecognitionInstance;
  webkit?: {
    messageHandlers?: {
      helleBridge?: {
        postMessage: (msg: unknown) => void;
      };
    };
  };
}

function getHostWindow(): NativeHostWindow {
  return globalThis as unknown as NativeHostWindow;
}

export function isNativeMacHost(): boolean {
  const win = getHostWindow();
  return Boolean(win.helleNativeStatus || win.webkit?.messageHandlers?.helleBridge);
}

export function postNativeBridgeAction(action: string, payload?: unknown): boolean {
  const bridge = getHostWindow().webkit?.messageHandlers?.helleBridge;
  if (!bridge) return false;
  bridge.postMessage(payload !== undefined ? { action, payload } : { action });
  return true;
}

export function syncNativeWindowChrome(options: {
  theme: "paper-light" | "slate-dark";
  locale: UiLocale;
}): void {
  postNativeBridgeAction("syncAppearance", options);
}

export interface TitlebarHitRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const DEFAULT_TITLEBAR_DRAG_BAND_HEIGHT_PX = 56;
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
  const resolvedBandHeight =
    dragBandHeight ??
    (measuredToolbarBottom > 34 ? measuredToolbarBottom : DEFAULT_TITLEBAR_DRAG_BAND_HEIGHT_PX);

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

  postNativeBridgeAction("syncTitlebarHitRegions", {
    dragBandHeight: resolvedBandHeight,
    interactiveRects,
  });
  return interactiveRects;
}

export function requestNativeWindowClose(): boolean {
  return postNativeBridgeAction("performWindowClose");
}

export function triggerNativeWindowDrag(isDoubleClick = false): void {
  postNativeBridgeAction(isDoubleClick ? "zoomWindow" : "beginWindowDrag");
}

export function detectGermanVoiceStatus(): VoiceEnvironmentReport {
  const win = getHostWindow();
  if (win.helleNativeStatus) {
    return {
      statusCode: win.helleNativeStatus.hasPremiumGermanVoice
        ? VOICE_STATUS_CODES.PREMIUM_READY
        : VOICE_STATUS_CODES.COMPACT_ONLY,
      voiceName: win.helleNativeStatus.activeVoiceName ?? "Anna",
      isNativeBridge: true,
      hasKeychainApiKey: Boolean(win.helleNativeStatus.hasKeychainApiKey),
      supportsSpeechRecognition: Boolean(win.helleNativeStatus.supportsSpeechRecognition ?? true),
    };
  }

  const webSttAvailable = Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("de"));
    if (voices.length === 0) {
      return {
        statusCode: VOICE_STATUS_CODES.COMPACT_ONLY,
        voiceName: GERMAN_LOCALE_CODE,
        isNativeBridge: false,
        hasKeychainApiKey: false,
        supportsSpeechRecognition: webSttAvailable,
      };
    }
    const premium = voices.find((v) => PREMIUM_VOICE_REGEX.test(v.name));
    const firstVoice = voices[0];
    if (premium) {
      return {
        statusCode: VOICE_STATUS_CODES.PREMIUM_READY,
        voiceName: premium.name,
        isNativeBridge: false,
        hasKeychainApiKey: false,
        supportsSpeechRecognition: webSttAvailable,
      };
    }
    return {
      statusCode: VOICE_STATUS_CODES.COMPACT_ONLY,
      voiceName: firstVoice ? firstVoice.name : GERMAN_LOCALE_CODE,
      isNativeBridge: false,
      hasKeychainApiKey: false,
      supportsSpeechRecognition: webSttAvailable,
    };
  }

  return {
    statusCode: VOICE_STATUS_CODES.UNAVAILABLE,
    voiceName: "System",
    isNativeBridge: false,
    hasKeychainApiKey: false,
    supportsSpeechRecognition: webSttAvailable,
  };
}

export function openMacVoiceSettings(): void {
  if (postNativeBridgeAction("openVoiceSettings")) {
    return;
  }
  if (typeof window !== "undefined") {
    window.location.href = MACOS_SPOKEN_CONTENT_URL;
  }
}

export function saveKeychainApiKey(apiKey: string): boolean {
  const trimmed = apiKey.trim();
  if (!trimmed) return false;
  const sent = postNativeBridgeAction("saveKeychainKey", { apiKey: trimmed });
  if (sent) {
    const win = getHostWindow();
    if (win.helleNativeStatus) {
      win.helleNativeStatus.hasKeychainApiKey = true;
    }
  }
  return sent;
}

export function clearKeychainApiKey(): boolean {
  const sent = postNativeBridgeAction("clearKeychainKey");
  if (sent) {
    const win = getHostWindow();
    if (win.helleNativeStatus) {
      win.helleNativeStatus.hasKeychainApiKey = false;
    }
  }
  return sent;
}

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

export function stopGermanSpeech(): void {
  postNativeBridgeAction("stopSpeaking");
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakGermanWithSyllables(
  plainText: string,
  syllableSegments: string[],
  rate: number,
  onActiveSyllable?: (index: number) => void,
): () => void {
  const timers: Array<ReturnType<typeof setTimeout>> = [];
  let boundaryReceived = false;

  // Compute cumulative character spans for each syllable so real TTS boundary events snap accurately
  const charThresholds: number[] = [];
  let cursor = 0;
  for (const seg of syllableSegments) {
    const cleanLen = seg.replaceAll("·", "").length;
    charThresholds.push(cursor);
    cursor += Math.max(1, cleanLen);
  }

  function handleCharIndex(charIndex: number): void {
    if (!onActiveSyllable || charThresholds.length === 0) return;
    boundaryReceived = true;
    let matchedIdx = 0;
    for (let i = 0; i < charThresholds.length; i++) {
      if (charIndex >= (charThresholds[i] ?? 0)) {
        matchedIdx = i;
      }
    }
    onActiveSyllable(matchedIdx);
  }

  const onNativeBoundary = (ev: Event): void => {
    const detail = (ev as CustomEvent<{ charIndex?: number; done?: boolean }>).detail;
    if (detail?.done) {
      onActiveSyllable?.(-1);
    } else if (typeof detail?.charIndex === "number") {
      handleCharIndex(detail.charIndex);
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("helle:ttsBoundary", onNativeBoundary);
  }

  if (postNativeBridgeAction("speakGerman", { text: plainText, rate })) {
    // Native AVSpeechSynthesizer started
  } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = GERMAN_LOCALE_CODE;
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("de"));
    const best = voices.find((v) => PREMIUM_VOICE_REGEX.test(v.name)) ?? voices[0];
    if (best) utterance.voice = best;
    utterance.onboundary = (ev) => {
      handleCharIndex(ev.charIndex);
    };
    utterance.onend = () => {
      onActiveSyllable?.(-1);
    };
    window.speechSynthesis.speak(utterance);
  }

  // Deterministic syllable timer fallback when compact voices omit sub-word boundary events
  if (onActiveSyllable && syllableSegments.length > 0) {
    let elapsedMs = 0;
    const basePerCharMs = Math.round(KARAOKE_BASE_CHAR_MS / Math.max(rate, KARAOKE_MIN_RATE));
    syllableSegments.forEach((seg, idx) => {
      timers.push(
        setTimeout(() => {
          if (!boundaryReceived || idx === 0) {
            onActiveSyllable(idx);
          }
        }, elapsedMs),
      );
      elapsedMs += Math.max(KARAOKE_MIN_SYLLABLE_MS, seg.length * basePerCharMs);
    });
    timers.push(setTimeout(() => onActiveSyllable(-1), elapsedMs + KARAOKE_RESET_PADDING_MS));
  }

  return () => {
    timers.forEach((t) => clearTimeout(t));
    if (typeof window !== "undefined") {
      window.removeEventListener("helle:ttsBoundary", onNativeBoundary);
    }
    stopGermanSpeech();
  };
}

export interface SpeechRecognitionSession {
  statusCode: SpeechRecognitionCode;
  stop: () => void;
}

export function startGermanSpeechRecognition(callbacks: {
  onTranscript: (transcript: string, isFinal: boolean) => void;
  onError?: () => void;
}): SpeechRecognitionSession {
  const win = getHostWindow();

  if (isNativeMacHost() && typeof window !== "undefined") {
    const listener = (ev: Event): void => {
      const detail = (
        ev as CustomEvent<{ transcript?: string; isFinal?: boolean; error?: boolean }>
      ).detail;
      if (detail?.error) {
        callbacks.onError?.();
        return;
      }
      if (typeof detail?.transcript === "string") {
        callbacks.onTranscript(detail.transcript, Boolean(detail.isFinal));
      }
    };
    window.addEventListener("helle:speechResult", listener);
    postNativeBridgeAction("startSpeechRecognition");
    return {
      statusCode: SPEECH_RECOGNITION_CODES.LISTENING,
      stop: () => {
        window.removeEventListener("helle:speechResult", listener);
        postNativeBridgeAction("stopSpeechRecognition");
      },
    };
  }

  const WebSpeechCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
  if (WebSpeechCtor) {
    const rec = new WebSpeechCtor();
    rec.lang = GERMAN_LOCALE_CODE;
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (ev) => {
      const parts: string[] = [];
      let allFinal = true;
      for (let i = 0; i < ev.results.length; i++) {
        const res = ev.results[i];
        if (!res) continue;
        if (!res.isFinal) allFinal = false;
        const alt = res[0];
        if (alt?.transcript) parts.push(alt.transcript);
      }
      if (parts.length > 0) {
        callbacks.onTranscript(parts.join(" "), allFinal);
      }
    };
    rec.onerror = () => callbacks.onError?.();
    rec.start();
    return {
      statusCode: SPEECH_RECOGNITION_CODES.LISTENING,
      stop: () => {
        try {
          rec.stop();
        } catch {
          // Ignore already-stopped Web Speech sessions
        }
      },
    };
  }

  return {
    statusCode: SPEECH_RECOGNITION_CODES.UNAVAILABLE,
    stop: () => undefined,
  };
}

const GeneratedScenePayloadSchema = z.object({
  title: z.string().min(2),
  lines: z
    .array(
      z.object({
        speaker: z.string().min(1),
        de: z.string().min(3),
        translation: z.string().min(3),
      }),
    )
    .min(2),
});

export interface GeneratedBerlinScene {
  title: string;
  targetVerb: string;
  source: "MACOS_KEYCHAIN" | "LOCAL_OLLAMA" | "OFFLINE_COMPOSER";
  knownCoveragePercent: number;
  lines: Array<{
    speaker: string;
    de: string;
    translation: string;
  }>;
}

function buildConstrainedPrompt(
  targetVerb: DerivedVerb,
  knownVerbIds: readonly string[],
  locale: UiLocale,
): string {
  const knownLemmas: string[] = [];
  for (const id of knownVerbIds.slice(0, 45)) {
    const v = DERIVED_VERB_BY_ID.get(id);
    if (v) knownLemmas.push(v.verb);
    const n = NOUN_BY_ID.get(id);
    if (n) knownLemmas.push(`${n.article} ${n.noun}`);
  }
  const vocabConstraint =
    knownLemmas.length > 0
      ? `Restrict at least 95% of content words to basic A1 function words plus these learner-known items: ${knownLemmas.join(", ")}.`
      : "Restrict 95% of words to ultra-high-frequency A1 everyday Berlin words.";

  return [
    "Write a 3-line realistic Berlin daily-life micro-dialogue in clear German.",
    `Mandatory i+1 target verb: ${targetVerb.verb} (meaning: ${targetVerb.natural.en}, auxiliary: ${targetVerb.auxiliary}, participle: ${targetVerb.partizipII}).`,
    vocabConstraint,
    "Keep each line under 12 words. Never use em-dashes or en-dashes.",
    locale === "fr"
      ? "Translate each line into natural Québécois French (fr-CA: courriel, épicerie, fin de semaine, appart, cellulaire)."
      : "Translate each line into natural American English (en-US: apartment, lease, cell phone, subway, checking account).",
    'Return strict JSON: {"title": string, "lines": [{"speaker": string, "de": string, "translation": string}]}',
  ].join("\n");
}

function measureSceneCoverage(
  lines: ReadonlyArray<{ de: string }>,
  knownSet: ReadonlySet<string>,
): number {
  const joined = lines.map((l) => l.de).join(" ");
  return analyzeGermanSentence(joined, knownSet).knownCoveragePercent;
}

function requestNativeKeychainCompletion(
  prompt: string,
  signal?: AbortSignal,
): Promise<string | null> {
  if (!isNativeMacHost() || typeof window === "undefined") {
    return Promise.resolve(null);
  }
  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      cleanup();
      resolve(null);
    }, AI_REQUEST_TIMEOUT_MS);

    const onAbort = (): void => {
      cleanup();
      resolve(null);
    };

    const onReply = (ev: Event): void => {
      const detail = (ev as CustomEvent<{ requestId?: string; jsonText?: string | null }>).detail;
      if (detail?.requestId !== requestId) return;
      cleanup();
      resolve(detail.jsonText ?? null);
    };

    function cleanup(): void {
      clearTimeout(timeout);
      window.removeEventListener("helle:aiCompletion", onReply);
      signal?.removeEventListener("abort", onAbort);
    }

    window.addEventListener("helle:aiCompletion", onReply);
    signal?.addEventListener("abort", onAbort);
    const posted = postNativeBridgeAction("generateKeychainCompletion", { requestId, prompt });
    if (!posted) {
      cleanup();
      resolve(null);
    }
  });
}

export async function generateConstrainedBerlinScene(options: {
  targetVerb: DerivedVerb;
  knownVerbIds: string[];
  locale: UiLocale;
  aiMode?: "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN";
  signal?: AbortSignal;
}): Promise<GeneratedBerlinScene> {
  const { targetVerb, knownVerbIds, locale, aiMode = "OFFLINE_COMPOSER", signal } = options;
  const knownSet = new Set<string>([...knownVerbIds, targetVerb.id]);
  const prompt = buildConstrainedPrompt(targetVerb, knownVerbIds, locale);

  if (aiMode === "MACOS_KEYCHAIN") {
    const rawKeychainJson = await requestNativeKeychainCompletion(prompt, signal);
    if (rawKeychainJson) {
      try {
        const parsed = GeneratedScenePayloadSchema.safeParse(JSON.parse(rawKeychainJson));
        if (parsed.success) {
          return {
            title: parsed.data.title,
            targetVerb: targetVerb.verb,
            source: "MACOS_KEYCHAIN",
            knownCoveragePercent: measureSceneCoverage(parsed.data.lines, knownSet),
            lines: parsed.data.lines,
          };
        }
      } catch {
        // Fall through cleanly
      }
    }
  }

  if (aiMode === "LOCAL_OLLAMA" && typeof fetch !== "undefined") {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_REQUEST_TIMEOUT_MS);
    const onCallerAbort = (): void => controller.abort();
    signal?.addEventListener("abort", onCallerAbort);

    try {
      const response = await fetch(DEFAULT_OLLAMA_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: DEFAULT_OLLAMA_MODEL,
          prompt,
          stream: false,
          format: "json",
        }),
      });

      if (response.ok) {
        const payload = (await response.json()) as { response?: unknown };
        if (typeof payload.response === "string") {
          const parsed = GeneratedScenePayloadSchema.safeParse(JSON.parse(payload.response));
          if (parsed.success) {
            return {
              title: parsed.data.title,
              targetVerb: targetVerb.verb,
              source: "LOCAL_OLLAMA",
              knownCoveragePercent: measureSceneCoverage(parsed.data.lines, knownSet),
              lines: parsed.data.lines,
            };
          }
        }
      }
    } catch {
      // Gracefully fall back to deterministic offline composer when Ollama is unreachable
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onCallerAbort);
    }
  }

  const root = VERB_ROOT_BY_ID.get(targetVerb.rootId);
  const offlineLines = [
    {
      speaker: "Alex",
      de: `Kurze Frage im Büro: Wie nutzt du heute "${root?.root ?? targetVerb.verb}"?`,
      translation: translate(locale, "berlin.offlineScene.line1", {
        verb: root?.root ?? targetVerb.verb,
      }),
    },
    {
      speaker: "Du",
      de: targetVerb.clauses.hauptsatz.germanPlain,
      translation: targetVerb.clauses.hauptsatz.natural[locale],
    },
    {
      speaker: "Alex",
      de: `Alles klar! Und gestern: ${targetVerb.clauses.perfekt.germanPlain}`,
      translation: translate(locale, "berlin.offlineScene.line3", {
        perfektTranslation: targetVerb.clauses.perfekt.natural[locale],
      }),
    },
  ];

  return {
    title: translate(locale, "berlin.offlineScene.title", { verb: targetVerb.syllables }),
    targetVerb: targetVerb.verb,
    source: "OFFLINE_COMPOSER",
    knownCoveragePercent: Math.max(95, measureSceneCoverage(offlineLines, knownSet)),
    lines: offlineLines,
  };
}

const ALLOWED_RELEASE_URL_PREFIX = "https://github.com/coredium98/helle/";
const UPDATE_CHECK_TIMEOUT_MS = 6000;

const GitHubLatestReleaseSchema = z.object({
  tag_name: z.string().min(1),
  html_url: z.string().url(),
  draft: z.boolean().optional(),
  prerelease: z.boolean().optional(),
});

export interface HelleUpdateReport {
  status: UpdateStatusCode;
  currentVersion: string;
  latestVersion: string;
  releaseUrl: string;
}

export function normalizeVersionTag(raw: string): string {
  return raw.trim().replace(/^[vV]/, "");
}

function parseSemverTriplet(raw: string): readonly [number, number, number] | null {
  const cleaned = normalizeVersionTag(raw);
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(cleaned);
  if (!match) return null;
  const major = Number(match[1]);
  const minor = Number(match[2]);
  const patch = Number(match[3]);
  if (Number.isNaN(major) || Number.isNaN(minor) || Number.isNaN(patch)) return null;
  return [major, minor, patch] as const;
}

export function isRemoteVersionNewer(currentVersion: string, remoteTagOrVersion: string): boolean {
  const curr = parseSemverTriplet(currentVersion);
  const rem = parseSemverTriplet(remoteTagOrVersion);
  if (!curr || !rem) return false;
  if (rem[0] !== curr[0]) return rem[0] > curr[0];
  if (rem[1] !== curr[1]) return rem[1] > curr[1];
  return rem[2] > curr[2];
}

export async function checkForHelleUpdate(options?: {
  currentVersion?: string;
  apiUrl?: string;
  signal?: AbortSignal;
}): Promise<HelleUpdateReport> {
  const currentVersion = normalizeVersionTag(options?.currentVersion ?? HELLE_APP_VERSION);
  const apiUrl = options?.apiUrl ?? HELLE_LATEST_RELEASE_API_URL;

  if (typeof fetch === "undefined") {
    return {
      status: UPDATE_STATUS_CODES.ERROR,
      currentVersion,
      latestVersion: currentVersion,
      releaseUrl: HELLE_RELEASES_URL,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPDATE_CHECK_TIMEOUT_MS);
  const onCallerAbort = (): void => controller.abort();
  options?.signal?.addEventListener("abort", onCallerAbort);

  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });

    // GitHub returns 404 when no formal release tag has been cut yet on the repository
    if (response.status === 404) {
      return {
        status: UPDATE_STATUS_CODES.UP_TO_DATE,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    if (!response.ok) {
      return {
        status: UPDATE_STATUS_CODES.ERROR,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    const rawJson: unknown = await response.json();
    const parsed = GitHubLatestReleaseSchema.safeParse(rawJson);
    if (!parsed.success) {
      return {
        status: UPDATE_STATUS_CODES.ERROR,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    const safeReleaseUrl = parsed.data.html_url.startsWith(ALLOWED_RELEASE_URL_PREFIX)
      ? parsed.data.html_url
      : HELLE_RELEASES_URL;
    const remoteClean = normalizeVersionTag(parsed.data.tag_name);
    const isNewer =
      !parsed.data.draft &&
      !parsed.data.prerelease &&
      isRemoteVersionNewer(currentVersion, remoteClean);

    return {
      status: isNewer ? UPDATE_STATUS_CODES.AVAILABLE : UPDATE_STATUS_CODES.UP_TO_DATE,
      currentVersion,
      latestVersion: isNewer ? remoteClean : currentVersion,
      releaseUrl: safeReleaseUrl,
    };
  } catch {
    return {
      status: UPDATE_STATUS_CODES.ERROR,
      currentVersion,
      latestVersion: currentVersion,
      releaseUrl: HELLE_RELEASES_URL,
    };
  } finally {
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", onCallerAbort);
  }
}

export function openExternalReleaseUrl(url?: string): void {
  const safeUrl = url && url.startsWith(ALLOWED_RELEASE_URL_PREFIX) ? url : HELLE_RELEASES_URL;
  if (postNativeBridgeAction("openExternalUrl", { url: safeUrl })) {
    return;
  }
  if (typeof window !== "undefined") {
    window.open(safeUrl, "_blank", "noopener,noreferrer");
  }
}
