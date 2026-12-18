import React, { useEffect, useRef, useState } from "react";
import { BERLIN_DIALOGUES, FUNCTIONAL_COLLOCATIONS } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import {
  detectGermanVoiceStatus,
  openMacVoiceSettings,
  speakGermanWithSyllables,
} from "@helle/platform";

export interface FluencyWorkspaceProps {
  locale: UiLocale;
  audioSpeed: 0.8 | 1.0;
}

const SHADOW_DRILLS = [
  {
    id: "shd_01",
    syllables: ["Ich", "kom·me", "mor·gen", "am", "Ost·kreuz", "an."],
    plain: "Ich komme morgen am Ostkreuz an.",
    fr: "J'arrive demain à Ostkreuz.",
    en: "I arrive at Ostkreuz tomorrow.",
  },
  {
    id: "shd_02",
    syllables: ["Gib", "mir", "bit·te", "kurz", "Be·scheid."],
    plain: "Gib mir bitte kurz Bescheid.",
    fr: "Fais-moi vite signe, s'il te plaît.",
    en: "Please let me know briefly.",
  },
  {
    id: "shd_03",
    syllables: ["Oh·ne", "die", "Mel·de·be·schei·ni·gung", "geht", "es", "nicht."],
    plain: "Ohne die Meldebescheinigung geht es nicht.",
    fr: "Sans le certificat de domicile, ça ne passe pas.",
    en: "Without the registration certificate, it will not work.",
  },
  {
    id: "shd_04",
    syllables: ["Für", "Rück·fra·gen", "ste·he", "ich", "zur", "Ver·fü·gung."],
    plain: "Für Rückfragen stehe ich zur Verfügung.",
    fr: "Je reste à disposition pour toute question.",
    en: "I remain available for follow-up questions.",
  },
];

export function FluencyWorkspace({
  locale,
  audioSpeed,
}: FluencyWorkspaceProps): React.ReactElement {
  const [activeDrillIdx, setActiveDrillIdx] = useState(0);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const cancelRef = useRef<(() => void) | null>(null);

  const voiceStatus = detectGermanVoiceStatus();
  const drill = SHADOW_DRILLS[activeDrillIdx]!;

  useEffect(() => {
    return () => {
      cancelRef.current?.();
    };
  }, []);

  function startKaraoke(rate: number): void {
    cancelRef.current?.();
    cancelRef.current = speakGermanWithSyllables(drill.plain, drill.syllables, rate, (idx) =>
      setHighlightedIdx(idx),
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ margin: "0 0 6px", fontSize: 22, lineHeight: "26px", fontWeight: 700 }}>
          {translate(locale, "fluency.title")}
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: "var(--ink-secondary)" }}>
          {translate(locale, "fluency.subtitle")}
        </p>
      </div>

      {/* Native macOS German Voice Quality Banner */}
      <div
        className="helle-card"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          background:
            voiceStatus.statusCode === "VOICE_STATUS_PREMIUM_READY"
              ? "var(--status-ok-bg)"
              : "var(--status-warn-bg)",
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 600 }}>
          {translate(locale, voiceStatus.statusCode, { voice: voiceStatus.voiceName })}
        </span>
        {voiceStatus.statusCode === "VOICE_STATUS_COMPACT_ONLY" ? (
          <button type="button" className="helle-pill-btn" onClick={openMacVoiceSettings}>
            {translate(locale, "settings.openVoicePrefs")}
          </button>
        ) : null}
      </div>

      {/* Syllable-Synchronized Karaoke Shadowing Stage */}
      <section className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {SHADOW_DRILLS.map((d, idx) => (
            <button
              key={d.id}
              type="button"
              className="helle-pill-btn"
              data-primary={idx === activeDrillIdx}
              onClick={() => {
                setActiveDrillIdx(idx);
                setHighlightedIdx(-1);
              }}
            >
              Séq. {idx + 1}
            </button>
          ))}
        </div>

        <div
          lang="de"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            padding: "18px 14px",
            borderRadius: 10,
            background: "var(--canvas-bg)",
          }}
        >
          {drill.syllables.map((wordSyllables, idx) => {
            const active = idx === highlightedIdx;
            return (
              <span
                key={`${wordSyllables}-${idx}`}
                style={{
                  fontSize: 22,
                  fontWeight: active ? 700 : 600,
                  padding: "6px 12px",
                  borderRadius: 8,
                  background: active ? "var(--accent-macos)" : "var(--surface-card)",
                  color: active ? "#ffffff" : "var(--ink-primary)",
                  border: "1px solid var(--border-card)",
                }}
              >
                {wordSyllables}
              </span>
            );
          })}
        </div>

        <div style={{ fontSize: 14, color: "var(--ink-secondary)", fontWeight: 600 }}>
          {locale === "fr" ? drill.fr : drill.en}
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            className="helle-pill-btn"
            data-primary="true"
            onClick={() => startKaraoke(audioSpeed)}
          >
            🔊 {translate(locale, "fluency.shadow.start")} ({audioSpeed}x)
          </button>
          <button type="button" className="helle-pill-btn" onClick={() => startKaraoke(0.75)}>
            0,75x Articulation lente
          </button>
          <button type="button" className="helle-pill-btn" onClick={() => startKaraoke(1.12)}>
            1,12x Cadence Berlin
          </button>
        </div>
      </section>

      <section className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <strong style={{ fontSize: 14 }}>
          Séquences automatisées disponibles ({BERLIN_DIALOGUES.length} dialogues +{" "}
          {FUNCTIONAL_COLLOCATIONS.length} blocs B2-C1)
        </strong>
        <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
          Pratique de vitesse inspirée des travaux de Yo Hamada et Johannes Wimmer : zéro
          vocabulaire inconnu pendant le shadowing pour consacrer 100 % de la mémoire de travail à
          l'automatisation phonologique.
        </div>
      </section>
    </div>
  );
}
