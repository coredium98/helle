import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_DERIVED_VERBS,
  BERLIN_DIALOGUES,
  DEFAULT_CORPUS_SELECTION,
  DERIVED_VERB_BY_ID,
  type BerlinDialogueLine,
  type CefrLevel,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { analyzeGermanSentence } from "@helle/learning-engine";
import { generateConstrainedBerlinScene, type GeneratedBerlinScene } from "@helle/platform";
import { AudioIconButton, GenderBadge, MacSegmentedControl, SfIcon } from "@helle/ui";

function renderLineTokens(
  line: BerlinDialogueLine,
  speechMode: "clear" | "street",
): React.ReactNode {
  const text = speechMode === "clear" ? line.clearDe : line.streetDe;
  if (speechMode === "street" || (!line.v2Token && !line.closingToken)) {
    return text;
  }
  const words = text.split(/\s+/);
  return words.map((word, idx) => {
    const clean = word.replace(/[.,!?;:]/g, "").toLowerCase();
    const isV2 = line.v2Token !== undefined && clean === line.v2Token.toLowerCase();
    const isClosing = line.closingToken !== undefined && clean === line.closingToken.toLowerCase();
    const cls = isV2
      ? "helle-clause-token-v2"
      : isClosing
        ? "helle-clause-token-end"
        : "helle-clause-token";
    return (
      <React.Fragment key={`${word}-${idx}`}>
        {idx > 0 ? " " : ""}
        <span className={cls}>{word}</span>
      </React.Fragment>
    );
  });
}

export function BerlinWorkspace({
  locale,
  zeroTranslationMode = true,
  activeCefr,
  activeCornelsenTopicId = "ALL",
  knownLexemeIds,
  aiMode,
  onInspectLexeme,
  onPlayAudio,
}: {
  locale: UiLocale;
  zeroTranslationMode?: boolean;
  activeCefr: CefrLevel | "ALL";
  activeCornelsenTopicId?: string | "ALL";
  knownLexemeIds: string[];
  aiMode: "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN";
  onInspectLexeme: (lexemeId: string) => void;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [speechMode, setSpeechMode] = useState<"clear" | "street">("clear");
  const [xrayInput, setXrayInput] = useState<string>(DEFAULT_CORPUS_SELECTION.XRAY_SAMPLE_SENTENCE);
  const [targetVerbId, setTargetVerbId] = useState<string>(DEFAULT_CORPUS_SELECTION.VERB_ID);
  const [generatedScene, setGeneratedScene] = useState<GeneratedBerlinScene | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [revealedLineKeys, setRevealedLineKeys] = useState<Record<string, boolean>>({});
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const knownSet = useMemo(() => new Set(knownLexemeIds), [knownLexemeIds]);
  const xrayReport = useMemo(
    () => analyzeGermanSentence(xrayInput, knownSet),
    [xrayInput, knownSet],
  );

  const visibleDialogues = useMemo(() => {
    const filtered = BERLIN_DIALOGUES.filter(
      (d) =>
        (activeCefr === "ALL" || d.cefr === activeCefr) &&
        (activeCornelsenTopicId === "ALL" || d.cornelsenTopicId === activeCornelsenTopicId),
    );
    return filtered.length > 0 ? filtered : BERLIN_DIALOGUES;
  }, [activeCefr, activeCornelsenTopicId]);

  const sortedTargetVerbs = useMemo(() => {
    const filtered = ALL_DERIVED_VERBS.filter((v) => activeCefr === "ALL" || v.cefr === activeCefr);
    const pool = filtered.length > 0 ? filtered : [...ALL_DERIVED_VERBS];
    return [...pool].sort((a, b) => a.frequencyRank - b.frequencyRank);
  }, [activeCefr]);

  useEffect(() => {
    if (!sortedTargetVerbs.some((v) => v.id === targetVerbId)) {
      const first = sortedTargetVerbs[0];
      if (first) setTargetVerbId(first.id);
    }
  }, [sortedTargetVerbs, targetVerbId]);

  async function handleGenerateScene(): Promise<void> {
    const verb = DERIVED_VERB_BY_ID.get(targetVerbId) ?? sortedTargetVerbs[0];
    if (!verb) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setIsGenerating(true);
    try {
      const scene = await generateConstrainedBerlinScene({
        targetVerb: verb,
        knownVerbIds: knownLexemeIds,
        locale,
        aiMode,
        signal: controller.signal,
      });
      if (!controller.signal.aborted) {
        setGeneratedScene(scene);
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsGenerating(false);
      }
    }
  }

  return (
    <div className="helle-stack-lg">
      <div className="helle-row-between-wrap">
        <h1 className="helle-page-title">{translate(locale, "berlin.title")}</h1>
        <MacSegmentedControl
          ariaLabel={translate(locale, "berlin.title")}
          value={speechMode}
          options={[
            { value: "clear", label: translate(locale, "berlin.speechMode.clear") },
            { value: "street", label: translate(locale, "berlin.speechMode.street") },
          ]}
          onChange={setSpeechMode}
        />
      </div>

      {/* Offline Morphological & Satzklammer X-Ray Scanner */}
      <section className="helle-card helle-stack-md">
        <div className="helle-row-between-wrap">
          <strong className="helle-section-title">{translate(locale, "berlin.xray.title")}</strong>
          <div className="helle-row-wrap">
            <span className="helle-tag-chip">
              {translate(locale, "berlin.xray.coverageBadge", {
                percent: xrayReport.knownCoveragePercent,
              })}
            </span>
            {xrayInput !== DEFAULT_CORPUS_SELECTION.XRAY_SAMPLE_SENTENCE ? (
              <button
                type="button"
                className="helle-pill-btn"
                onClick={() => {
                  setXrayInput(DEFAULT_CORPUS_SELECTION.XRAY_SAMPLE_SENTENCE);
                  onInspectLexeme("lex_v_ausdrucken_01");
                }}
              >
                {translate(locale, "berlin.xray.analyze")}
              </button>
            ) : null}
          </div>
        </div>

        <textarea
          rows={2}
          lang="de"
          className="helle-mac-textarea"
          value={xrayInput}
          onChange={(e) => setXrayInput(e.target.value)}
          placeholder={translate(locale, "berlin.xray.placeholder")}
        />

        {xrayReport.bracketSpan ? (
          <div className="helle-banner-accent">
            <span>
              {translate(locale, xrayReport.bracketSpan.kindCode, {
                start: xrayReport.bracketSpan.startToken,
                end: xrayReport.bracketSpan.endToken,
              })}
            </span>
          </div>
        ) : null}

        <div className="helle-row-wrap" lang="de">
          {xrayReport.tokens.map((tok) => {
            const isBracket =
              tok.role === "V2_ANCHOR" ||
              tok.role === "CLOSING_BRACKET" ||
              tok.role === "SUBORDINATOR";
            return (
              <button
                key={`${tok.rawToken}-${tok.index}`}
                type="button"
                className="helle-xray-token"
                data-bracket={isBracket}
                onClick={() => {
                  if (tok.matchedLexemeId) onInspectLexeme(tok.matchedLexemeId);
                  onPlayAudio(tok.cleanWord);
                }}
              >
                <span>{tok.segmentedDisplay}</span>
                {tok.predictedGender ? <GenderBadge gender={tok.predictedGender} /> : null}
              </button>
            );
          })}
        </div>
      </section>

      {/* Constrained i+1 Berlin Micro-Scene Generator */}
      <section className="helle-card helle-stack-md">
        <div className="helle-row-between-wrap">
          <strong className="helle-section-title">
            {translate(locale, "berlin.generator.title")}
          </strong>
          <div className="helle-row-wrap">
            <select
              className="helle-mac-select"
              aria-label={translate(locale, "berlin.generator.targetAria")}
              value={targetVerbId}
              onChange={(e) => {
                setTargetVerbId(e.target.value);
                onInspectLexeme(e.target.value);
              }}
            >
              {sortedTargetVerbs.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.syllables} ({v.cefr}) : {v.natural[locale]}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              disabled={isGenerating}
              onClick={() => void handleGenerateScene()}
            >
              <SfIcon name="sparkles" size={14} />
              <span>
                {isGenerating
                  ? translate(locale, "berlin.generator.loading")
                  : translate(locale, "berlin.generator.cta")}
              </span>
            </button>
          </div>
        </div>

        {generatedScene ? (
          <div className="helle-inset-well helle-stack-sm">
            <div className="helle-row-between-wrap">
              <strong lang="de">{generatedScene.title}</strong>
              <span className="helle-meta-caption">
                {translate(locale, "berlin.generator.sourceBadge", {
                  source: translate(locale, `berlin.generator.source.${generatedScene.source}`),
                  coverage: generatedScene.knownCoveragePercent,
                })}
              </span>
            </div>
            {generatedScene.lines.map((line, idx) => {
              const genKey = `gen-${idx}`;
              const showTranslation = !zeroTranslationMode || Boolean(revealedLineKeys[genKey]);
              return (
                <div key={`${line.speaker}-${idx}`} className="helle-row-between">
                  <div className="helle-stack-xs">
                    <div>
                      <span className="helle-meta-caption">{line.speaker}: </span>
                      <span lang="de">{line.de}</span>
                    </div>
                    {showTranslation ? (
                      <div className="helle-secondary-text">{line.translation}</div>
                    ) : null}
                  </div>
                  <div className="helle-row-wrap">
                    {zeroTranslationMode ? (
                      <button
                        type="button"
                        className="helle-pill-btn"
                        onClick={() =>
                          setRevealedLineKeys((prev) => ({ ...prev, [genKey]: !prev[genKey] }))
                        }
                      >
                        {translate(
                          locale,
                          showTranslation ? "course.zeroTrans.hide" : "course.zeroTrans.peek",
                        )}
                      </button>
                    ) : null}
                    <AudioIconButton
                      germanText={line.de}
                      locale={locale}
                      onPlay={() => onPlayAudio(line.de)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </section>

      {/* Curated Berlin Kiez & Professional Dialogues */}
      <div className="helle-grid-auto-wide">
        {visibleDialogues.map((dlg) => (
          <article key={dlg.id} className="helle-card helle-stack-sm">
            <div className="helle-row-between">
              <span className="helle-meta-caption">
                {dlg.cefr} · {dlg.district}
              </span>
              <SfIcon name="tram" size={15} />
            </div>
            <strong className="helle-section-title">{dlg.title[locale]}</strong>

            {dlg.lines.map((line, idx) => {
              const lineKey = `${dlg.id}-${idx}`;
              const showTranslation = !zeroTranslationMode || Boolean(revealedLineKeys[lineKey]);
              const deText = speechMode === "clear" ? line.clearDe : line.streetDe;
              const activeTranslation =
                speechMode === "street" && line.streetTranslation
                  ? line.streetTranslation[locale]
                  : line.translation[locale];
              return (
                <div key={lineKey} className="helle-dialogue-line">
                  <div className="helle-row-between">
                    <span className="helle-meta-caption">{line.speaker}</span>
                    <div className="helle-row-wrap">
                      {zeroTranslationMode ? (
                        <button
                          type="button"
                          className="helle-pill-btn"
                          onClick={() =>
                            setRevealedLineKeys((prev) => ({
                              ...prev,
                              [lineKey]: !prev[lineKey],
                            }))
                          }
                        >
                          {translate(
                            locale,
                            showTranslation ? "course.zeroTrans.hide" : "course.zeroTrans.peek",
                          )}
                        </button>
                      ) : null}
                      <AudioIconButton
                        germanText={deText}
                        locale={locale}
                        onPlay={() => onPlayAudio(deText)}
                      />
                    </div>
                  </div>
                  <div className="helle-clause-words" lang="de">
                    <span>{renderLineTokens(line, speechMode)}</span>
                  </div>
                  {showTranslation ? (
                    <div className="helle-secondary-text">{activeTranslation}</div>
                  ) : null}
                  {speechMode === "street" && line.streetNote ? (
                    <div className="helle-street-note">
                      {translate(locale, "berlin.streetNotePrefix", {
                        note: line.streetNote[locale],
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </article>
        ))}
      </div>
    </div>
  );
}
