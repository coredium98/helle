import React, { useMemo, useState } from "react";
import { BERLIN_DIALOGUES, VERB_ROOTS, type CefrLevel } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { analyzeGermanSentence } from "@helle/learning-engine";
import { generateConstrainedBerlinScene, type GeneratedBerlinScene } from "@helle/platform";
import { GenderBadge } from "@helle/ui";

export interface BerlinWorkspaceProps {
  locale: UiLocale;
  activeCefr: CefrLevel | "ALL";
  knownLexemeIds: string[];
  preferOllama: boolean;
  onInspectLexeme: (lexemeId: string) => void;
  onPlayAudio: (germanText: string) => void;
}

export function BerlinWorkspace({
  locale,
  activeCefr,
  knownLexemeIds,
  preferOllama,
  onInspectLexeme,
  onPlayAudio,
}: BerlinWorkspaceProps): React.ReactElement {
  const [speechMode, setSpeechMode] = useState<"clear" | "street">("clear");
  const [xrayInput, setXrayInput] = useState(
    "Ich drucke Ihre Meldebescheinigung im Bürgeramt sofort aus.",
  );
  const [targetVerbId, setTargetVerbId] = useState("lex_v_ankommen_01");
  const [generatedScene, setGeneratedScene] = useState<GeneratedBerlinScene | null>(null);

  const xrayReport = useMemo(() => analyzeGermanSentence(xrayInput), [xrayInput]);
  const allVerbs = useMemo(() => VERB_ROOTS.flatMap((r) => r.derivatives), []);

  const visibleDialogues = useMemo(
    () => BERLIN_DIALOGUES.filter((d) => activeCefr === "ALL" || d.cefr === activeCefr),
    [activeCefr],
  );

  async function handleGenerateScene(): Promise<void> {
    const verb = allVerbs.find((v) => v.id === targetVerbId) ?? allVerbs[0]!;
    const scene = await generateConstrainedBerlinScene({
      targetVerb: verb,
      knownVerbIds: knownLexemeIds,
      locale,
      preferOllama,
    });
    setGeneratedScene(scene);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 22, lineHeight: "26px", fontWeight: 700 }}>
          {translate(locale, "berlin.title")}
        </h1>

        <div style={{ display: "flex", gap: 6 }}>
          <button
            type="button"
            className="helle-pill-btn"
            data-primary={speechMode === "clear"}
            onClick={() => setSpeechMode("clear")}
          >
            {translate(locale, "berlin.speechMode.clear")}
          </button>
          <button
            type="button"
            className="helle-pill-btn"
            data-primary={speechMode === "street"}
            onClick={() => setSpeechMode("street")}
          >
            {translate(locale, "berlin.speechMode.street")}
          </button>
        </div>
      </div>

      {/* Offline X-Ray Morphological & Satzklammer Scanner */}
      <section className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>
          {translate(locale, "berlin.xray.title")}
        </div>
        <textarea
          value={xrayInput}
          onChange={(e) => setXrayInput(e.target.value)}
          placeholder={translate(locale, "berlin.xray.placeholder")}
          rows={2}
          lang="de"
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid var(--border-card)",
            background: "var(--canvas-bg)",
            color: "var(--ink-primary)",
            resize: "vertical",
          }}
        />

        {xrayReport.bracketSpan ? (
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--accent-macos)",
              padding: "6px 10px",
              borderRadius: 7,
              background: "var(--accent-macos-soft)",
            }}
          >
            ⌒ {xrayReport.bracketSpan.label}
          </div>
        ) : null}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} lang="de">
          {xrayReport.tokens.map((tok) => {
            const isBracket = tok.role === "V2_ANCHOR" || tok.role === "CLOSING_BRACKET";
            return (
              <button
                key={`${tok.rawToken}-${tok.index}`}
                type="button"
                onClick={() => {
                  onPlayAudio(tok.cleanWord);
                  if (tok.matchedLexemeId) onInspectLexeme(tok.matchedLexemeId);
                }}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 3,
                  padding: "7px 10px",
                  borderRadius: 8,
                  border: isBracket
                    ? "1.5px solid var(--accent-macos)"
                    : "1px solid var(--border-card)",
                  background: isBracket ? "var(--accent-macos-soft)" : "var(--canvas-bg)",
                  color: "var(--ink-primary)",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontWeight: isBracket || tok.bricks.length > 1 ? 700 : 500 }}>
                  {tok.segmentedDisplay}
                </span>
                {tok.predictedGender ? <GenderBadge gender={tok.predictedGender} /> : null}
              </button>
            );
          })}
        </div>
      </section>

      {/* i+1 Constrained Berlin Scene Generator */}
      <section className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <strong style={{ fontSize: 14 }}>{translate(locale, "berlin.generator.title")}</strong>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <select
              value={targetVerbId}
              onChange={(e) => setTargetVerbId(e.target.value)}
              aria-label="Target verb"
              style={{
                height: 30,
                borderRadius: 8,
                padding: "0 10px",
                border: "1px solid var(--border-card)",
                background: "var(--surface-card)",
                color: "var(--ink-primary)",
              }}
            >
              {allVerbs.slice(0, 35).map((v) => (
                <option key={v.id} value={v.id}>
                  {v.verb} ({v.natural[locale]})
                </option>
              ))}
            </select>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              onClick={() => void handleGenerateScene()}
            >
              {translate(locale, "berlin.generator.cta")}
            </button>
          </div>
        </div>

        {generatedScene ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              padding: 12,
              borderRadius: 9,
              background: "var(--canvas-bg)",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent-macos)" }}>
              {generatedScene.title}
            </div>
            {generatedScene.lines.map((line, idx) => (
              <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div lang="de">
                  <strong>{line.speaker} :</strong> {line.de}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {line.translation}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* Authentic Berlin A1-C1 Dialogues */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: 14,
        }}
      >
        {visibleDialogues.map((dlg) => (
          <article
            key={dlg.id}
            className="helle-card"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--accent-macos)" }}>
                  {dlg.cefr} · {dlg.district}
                </div>
                <h2 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700 }}>
                  {dlg.title[locale]}
                </h2>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {dlg.lines.map((line, idx) => {
                const activeGerman = speechMode === "street" ? line.streetDe : line.clearDe;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 9,
                      background: "var(--canvas-bg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-tertiary)" }}>
                        {line.speaker}
                      </span>
                      <button
                        type="button"
                        className="helle-pill-btn"
                        onClick={() => onPlayAudio(activeGerman)}
                      >
                        🔊
                      </button>
                    </div>
                    <div lang="de" style={{ fontWeight: 600 }}>
                      {activeGerman}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                      {line.translation[locale]}
                    </div>
                    {speechMode === "street" && line.streetNote ? (
                      <div style={{ fontSize: 11, color: "var(--morph-dual)", fontWeight: 600 }}>
                        Oreille Berlin : {line.streetNote[locale]}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
