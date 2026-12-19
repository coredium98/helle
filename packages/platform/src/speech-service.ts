import {
  HELLE_DEFAULTS,
  HOST_PLATFORM_CODES,
  SPEECH_RECOGNITION_CODES,
  VOICE_STATUS_CODES,
  type SpeechRecognitionCode,
  type VoiceStatusCode,
} from "@helle/i18n";
import { detectHostPlatform, getNativeHostGlobals, postNativeBridgeCommand } from "./bridge-client";

const AUDIO_CFG = HELLE_DEFAULTS.audio;
const DEFAULT_TARGET_BCP47 = "de-DE";
const PREMIUM_VOICE_REGEX = /premium|enhanced|siri|neural|natural|petra|katja|conrad|denise|salma/i;

export interface VoiceEnvironmentReport {
  statusCode: VoiceStatusCode;
  voiceName: string;
  isNativeBridge: boolean;
  hasKeychainApiKey: boolean;
  supportsSpeechRecognition: boolean;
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

interface WebSpeechWindow {
  SpeechRecognition?: new () => WebSpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => WebSpeechRecognitionInstance;
}

export function detectVoiceEnvironment(langBcp47 = DEFAULT_TARGET_BCP47): VoiceEnvironmentReport {
  const host = getNativeHostGlobals();
  const speechWin = globalThis as unknown as WebSpeechWindow;
  const webSttAvailable = Boolean(speechWin.SpeechRecognition || speechWin.webkitSpeechRecognition);
  const langPrefix = (langBcp47.split("-")[0] ?? "de").toLowerCase();

  if (host.helleNativeStatus) {
    const hasKey = Boolean(
      host.helleNativeStatus.hasStoredApiCredential ?? host.helleNativeStatus.hasKeychainApiKey,
    );
    const hasNativePremium = Boolean(
      host.helleNativeStatus.hasPremiumVoice ?? host.helleNativeStatus.hasPremiumGermanVoice,
    );
    if (host.helleNativeStatus.activeVoiceName) {
      return {
        statusCode: hasNativePremium
          ? VOICE_STATUS_CODES.PREMIUM_READY
          : VOICE_STATUS_CODES.COMPACT_ONLY,
        voiceName: host.helleNativeStatus.activeVoiceName,
        isNativeBridge: true,
        hasKeychainApiKey: hasKey,
        supportsSpeechRecognition: Boolean(
          host.helleNativeStatus.supportsSpeechRecognition ?? webSttAvailable,
        ),
      };
    }
  }

  const hasStoredKey = Boolean(
    host.helleNativeStatus?.hasStoredApiCredential ?? host.helleNativeStatus?.hasKeychainApiKey,
  );

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const voices = window.speechSynthesis
      .getVoices()
      .filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (voices.length === 0) {
      return {
        statusCode: VOICE_STATUS_CODES.COMPACT_ONLY,
        voiceName: langBcp47,
        isNativeBridge: Boolean(host.__TAURI_INTERNALS__),
        hasKeychainApiKey: hasStoredKey,
        supportsSpeechRecognition: webSttAvailable,
      };
    }
    const premium = voices.find((v) => PREMIUM_VOICE_REGEX.test(v.name));
    const firstVoice = voices[0];
    return {
      statusCode: premium ? VOICE_STATUS_CODES.PREMIUM_READY : VOICE_STATUS_CODES.COMPACT_ONLY,
      voiceName: premium ? premium.name : firstVoice ? firstVoice.name : langBcp47,
      isNativeBridge: Boolean(host.__TAURI_INTERNALS__),
      hasKeychainApiKey: hasStoredKey,
      supportsSpeechRecognition: webSttAvailable,
    };
  }

  return {
    statusCode: VOICE_STATUS_CODES.UNAVAILABLE,
    voiceName: "System",
    isNativeBridge: false,
    hasKeychainApiKey: hasStoredKey,
    supportsSpeechRecognition: webSttAvailable,
  };
}

export const detectGermanVoiceStatus = (): VoiceEnvironmentReport =>
  detectVoiceEnvironment(DEFAULT_TARGET_BCP47);

export function openSystemVoiceSettings(): void {
  if (postNativeBridgeCommand("openVoiceSettings")) {
    return;
  }
  if (typeof window !== "undefined") {
    const platform = detectHostPlatform();
    window.location.href =
      platform === HOST_PLATFORM_CODES.WINDOWS
        ? AUDIO_CFG.windowsVoiceSettingsUrl
        : AUDIO_CFG.macosVoiceSettingsUrl;
  }
}

export const openMacVoiceSettings = openSystemVoiceSettings;

export function stopSpeech(): void {
  postNativeBridgeCommand("stopSpeaking");
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export const stopGermanSpeech = stopSpeech;

export function speakTextWithSegments(
  plainText: string,
  syllableSegments: string[],
  rate: number,
  onActiveSyllable?: (index: number) => void,
  langBcp47 = DEFAULT_TARGET_BCP47,
): () => void {
  const timers: Array<ReturnType<typeof setTimeout>> = [];
  let boundaryReceived = false;
  const langPrefix = (langBcp47.split("-")[0] ?? "de").toLowerCase();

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

  const host = getNativeHostGlobals();
  const useMacSwiftSpeech = Boolean(host.webkit?.messageHandlers?.helleBridge);
  if (
    useMacSwiftSpeech &&
    postNativeBridgeCommand("speakText", { text: plainText, rate, langBcp47 })
  ) {
    // Native macOS AVSpeechSynthesizer started
  } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = langBcp47;
    utterance.rate = rate;
    const voices = window.speechSynthesis
      .getVoices()
      .filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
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

  if (onActiveSyllable && syllableSegments.length > 0) {
    let elapsedMs = 0;
    const basePerCharMs = Math.round(
      AUDIO_CFG.karaokeBaseCharMs / Math.max(rate, AUDIO_CFG.karaokeMinRate),
    );
    syllableSegments.forEach((seg, idx) => {
      timers.push(
        setTimeout(() => {
          if (!boundaryReceived || idx === 0) {
            onActiveSyllable(idx);
          }
        }, elapsedMs),
      );
      elapsedMs += Math.max(AUDIO_CFG.karaokeMinSyllableMs, seg.length * basePerCharMs);
    });
    timers.push(
      setTimeout(() => onActiveSyllable(-1), elapsedMs + AUDIO_CFG.karaokeResetPaddingMs),
    );
  }

  return () => {
    timers.forEach((t) => clearTimeout(t));
    if (typeof window !== "undefined") {
      window.removeEventListener("helle:ttsBoundary", onNativeBoundary);
    }
    stopSpeech();
  };
}

export const speakGermanWithSyllables = (
  plainText: string,
  syllableSegments: string[],
  rate: number,
  onActiveSyllable?: (index: number) => void,
): (() => void) =>
  speakTextWithSegments(plainText, syllableSegments, rate, onActiveSyllable, DEFAULT_TARGET_BCP47);

export interface SpeechRecognitionSession {
  statusCode: SpeechRecognitionCode;
  stop: () => void;
}

export function startSpeechRecognitionSession(
  callbacks: {
    onTranscript: (transcript: string, isFinal: boolean) => void;
    onError?: () => void;
  },
  langBcp47 = DEFAULT_TARGET_BCP47,
): SpeechRecognitionSession {
  const host = getNativeHostGlobals();
  const speechWin = globalThis as unknown as WebSpeechWindow;

  if (host.webkit?.messageHandlers?.helleBridge && typeof window !== "undefined") {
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
    postNativeBridgeCommand("startSpeechRecognition", { langBcp47 });
    return {
      statusCode: SPEECH_RECOGNITION_CODES.LISTENING,
      stop: () => {
        window.removeEventListener("helle:speechResult", listener);
        postNativeBridgeCommand("stopSpeechRecognition");
      },
    };
  }

  const WebSpeechCtor = speechWin.SpeechRecognition ?? speechWin.webkitSpeechRecognition;
  if (WebSpeechCtor) {
    const rec = new WebSpeechCtor();
    rec.lang = langBcp47;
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

export const startGermanSpeechRecognition = (callbacks: {
  onTranscript: (transcript: string, isFinal: boolean) => void;
  onError?: () => void;
}): SpeechRecognitionSession => startSpeechRecognitionSession(callbacks, DEFAULT_TARGET_BCP47);
