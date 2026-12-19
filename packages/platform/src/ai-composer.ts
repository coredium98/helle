import { z } from "zod";
import { DERIVED_VERB_BY_ID, NOUN_BY_ID, VERB_ROOT_BY_ID, type DerivedVerb } from "@helle/corpus";
import {
  AI_PROVIDER_CODES,
  HELLE_DEFAULTS,
  normalizeAiProviderCode,
  translate,
  type AiProviderCode,
  type UiLocale,
} from "@helle/i18n";
import { analyzeGermanSentence } from "@helle/learning-engine";
import {
  getNativeHostGlobals,
  invokeNativeBridgeCommand,
  isNativeDesktopHost,
  postNativeBridgeCommand,
} from "./bridge-client";

const AI_CFG = HELLE_DEFAULTS.ai;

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
  source: AiProviderCode;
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
  for (const id of knownVerbIds.slice(0, AI_CFG.maxKnownContextItems)) {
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

async function requestSystemVaultCompletion(
  prompt: string,
  signal?: AbortSignal,
): Promise<string | null> {
  if (!isNativeDesktopHost() || typeof window === "undefined") {
    return null;
  }
  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const host = getNativeHostGlobals();

  if (host.__TAURI_INTERNALS__) {
    try {
      const reply = await invokeNativeBridgeCommand("completeAiJsonPrompt", {
        requestId,
        prompt,
      });
      return reply?.jsonText ?? null;
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      cleanup();
      resolve(null);
    }, AI_CFG.requestTimeoutMs);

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
    const posted = postNativeBridgeCommand("completeAiJsonPrompt", { requestId, prompt });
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
  aiMode?: string;
  signal?: AbortSignal;
}): Promise<GeneratedBerlinScene> {
  const { targetVerb, knownVerbIds, locale, signal } = options;
  const resolvedMode = normalizeAiProviderCode(options.aiMode);
  const knownSet = new Set<string>([...knownVerbIds, targetVerb.id]);
  const prompt = buildConstrainedPrompt(targetVerb, knownVerbIds, locale);

  if (resolvedMode === AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT) {
    const rawVaultJson = await requestSystemVaultCompletion(prompt, signal);
    if (rawVaultJson) {
      try {
        const parsed = GeneratedScenePayloadSchema.safeParse(JSON.parse(rawVaultJson));
        if (parsed.success) {
          return {
            title: parsed.data.title,
            targetVerb: targetVerb.verb,
            source: AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT,
            knownCoveragePercent: measureSceneCoverage(parsed.data.lines, knownSet),
            lines: parsed.data.lines,
          };
        }
      } catch {
        // Fall through cleanly
      }
    }
  }

  if (resolvedMode === AI_PROVIDER_CODES.LOCAL_OLLAMA && typeof fetch !== "undefined") {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_CFG.requestTimeoutMs);
    const onCallerAbort = (): void => controller.abort();
    signal?.addEventListener("abort", onCallerAbort);

    try {
      const response = await fetch(AI_CFG.ollamaEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: AI_CFG.ollamaModel,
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
              source: AI_PROVIDER_CODES.LOCAL_OLLAMA,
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
    source: AI_PROVIDER_CODES.OFFLINE_COMPOSER,
    knownCoveragePercent: Math.max(
      AI_CFG.minOfflineCoveragePercent,
      measureSceneCoverage(offlineLines, knownSet),
    ),
    lines: offlineLines,
  };
}
