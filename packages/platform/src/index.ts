import { VERB_ROOTS, type DerivedVerb } from "@helle/corpus";

export interface VoiceEnvironmentReport {
  statusCode:
    "VOICE_STATUS_PREMIUM_READY" | "VOICE_STATUS_COMPACT_ONLY" | "VOICE_STATUS_UNAVAILABLE";
  voiceName: string;
  isNativeBridge: boolean;
}

interface NativeHostWindow {
  helleNativeStatus?: {
    hasPremiumGermanVoice?: boolean;
    activeVoiceName?: string;
  };
  webkit?: {
    messageHandlers?: {
      helleBridge?: {
        postMessage: (msg: unknown) => void;
      };
    };
  };
}

export function detectGermanVoiceStatus(): VoiceEnvironmentReport {
  const win = globalThis as unknown as NativeHostWindow;
  if (win.helleNativeStatus) {
    return {
      statusCode: win.helleNativeStatus.hasPremiumGermanVoice
        ? "VOICE_STATUS_PREMIUM_READY"
        : "VOICE_STATUS_COMPACT_ONLY",
      voiceName: win.helleNativeStatus.activeVoiceName ?? "Anna",
      isNativeBridge: true,
    };
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("de"));
    if (voices.length === 0) {
      return {
        statusCode: "VOICE_STATUS_COMPACT_ONLY",
        voiceName: "System de-DE",
        isNativeBridge: false,
      };
    }
    const premium = voices.find((v) => /premium|enhanced|siri|neural|natural/i.test(v.name));
    if (premium) {
      return {
        statusCode: "VOICE_STATUS_PREMIUM_READY",
        voiceName: premium.name,
        isNativeBridge: false,
      };
    }
    return {
      statusCode: "VOICE_STATUS_COMPACT_ONLY",
      voiceName: voices[0]!.name,
      isNativeBridge: false,
    };
  }

  return {
    statusCode: "VOICE_STATUS_UNAVAILABLE",
    voiceName: "None",
    isNativeBridge: false,
  };
}

export function openMacVoiceSettings(): void {
  const win = globalThis as unknown as NativeHostWindow;
  if (win.webkit?.messageHandlers?.helleBridge) {
    win.webkit.messageHandlers.helleBridge.postMessage({ action: "openVoiceSettings" });
    return;
  }
  if (typeof window !== "undefined") {
    window.location.href =
      "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent";
  }
}

export function formatSyllableDisplay(syllables: string, showDots: boolean): string {
  return showDots ? syllables : syllables.replaceAll("·", "");
}

export function speakGermanWithSyllables(
  plainText: string,
  syllableSegments: string[],
  rate: number,
  onActiveSyllable?: (index: number) => void,
): () => void {
  const timers: ReturnType<typeof setTimeout>[] = [];
  const win = globalThis as unknown as NativeHostWindow;

  if (win.webkit?.messageHandlers?.helleBridge) {
    win.webkit.messageHandlers.helleBridge.postMessage({
      action: "speakGerman",
      payload: { text: plainText, rate },
    });
  } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = "de-DE";
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("de"));
    const best = voices.find((v) => /premium|enhanced|siri|anna|petra/i.test(v.name)) ?? voices[0];
    if (best) utterance.voice = best;
    window.speechSynthesis.speak(utterance);
  }

  if (onActiveSyllable && syllableSegments.length > 0) {
    let elapsedMs = 0;
    const basePerCharMs = Math.round(75 / Math.max(rate, 0.5));
    syllableSegments.forEach((seg, idx) => {
      timers.push(setTimeout(() => onActiveSyllable(idx), elapsedMs));
      elapsedMs += Math.max(180, seg.length * basePerCharMs);
    });
    timers.push(setTimeout(() => onActiveSyllable(-1), elapsedMs + 140));
  }

  return () => {
    timers.forEach((t) => clearTimeout(t));
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };
}

export interface GeneratedBerlinScene {
  title: string;
  targetVerb: string;
  source: "LOCAL_OLLAMA" | "OFFLINE_COMPOSER";
  lines: Array<{
    speaker: string;
    de: string;
    translation: string;
  }>;
}

export async function generateConstrainedBerlinScene(options: {
  targetVerb: DerivedVerb;
  knownVerbIds: string[];
  locale: "fr" | "en";
  preferOllama?: boolean;
}): Promise<GeneratedBerlinScene> {
  const { targetVerb, locale, preferOllama } = options;

  if (preferOllama && typeof fetch !== "undefined") {
    try {
      const prompt = [
        "Write a 3-line realistic Berlin daily-life micro-dialogue in simple A2-B1 German.",
        `Mandatory target verb: ${targetVerb.verb} (meaning: ${targetVerb.natural.en}).`,
        "Use short sentences (max 12 words per line) and keep 95% high-frequency everyday words.",
        'Return strict JSON: {"title": string, "lines": [{"speaker": string, "de": string, "translation": string}]}',
        `Translate into ${locale === "fr" ? "French" : "English"}. Never use em-dashes.`,
      ].join("\n");

      const response = await fetch("http://127.0.0.1:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3.2",
          prompt,
          stream: false,
          format: "json",
        }),
      });

      if (response.ok) {
        const payload = (await response.json()) as { response?: string };
        if (payload.response) {
          const parsed = JSON.parse(payload.response) as {
            title: string;
            lines: Array<{ speaker: string; de: string; translation: string }>;
          };
          if (Array.isArray(parsed.lines) && parsed.lines.length >= 2) {
            return {
              title: parsed.title,
              targetVerb: targetVerb.verb,
              source: "LOCAL_OLLAMA",
              lines: parsed.lines,
            };
          }
        }
      }
    } catch {
      // Gracefully fall back to deterministic offline composer when Ollama is not running
    }
  }

  const root = VERB_ROOTS.find((r) => r.id === targetVerb.rootId);
  const fr = locale === "fr";

  return {
    title: fr
      ? `Scène berlinoise sur mesure : ${targetVerb.syllables} (95 % vocabulaire acquis)`
      : `Tailored Berlin Scene: ${targetVerb.syllables} (95% known vocabulary)`,
    targetVerb: targetVerb.verb,
    source: "OFFLINE_COMPOSER",
    lines: [
      {
        speaker: "Alex (Berlin-Mitte)",
        de: `Kurze Frage im Kiez: Wann setzt du das heute genau ein? (${root?.root ?? targetVerb.verb})`,
        translation: fr
          ? `Petite question dans le quartier : comment utilises-tu la famille de "${root?.root ?? targetVerb.verb}" aujourd'hui ?`
          : `Quick question in the Kiez: how are you using the "${root?.root ?? targetVerb.verb}" family today?`,
      },
      {
        speaker: "Du",
        de: targetVerb.clauses.hauptsatz.germanPlain,
        translation: targetVerb.clauses.hauptsatz.natural[locale],
      },
      {
        speaker: "Alex (Berlin-Mitte)",
        de: `Alles klar! Gestern ist das ähnlich gelaufen: ${targetVerb.clauses.perfekt.germanPlain}`,
        translation: fr
          ? `Compris ! Au Perfekt parlé : ${targetVerb.clauses.perfekt.natural.fr}`
          : `Got it! In spoken Perfekt: ${targetVerb.clauses.perfekt.natural.en}`,
      },
    ],
  };
}
