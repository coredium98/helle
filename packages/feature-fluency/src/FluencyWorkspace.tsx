import React, { useEffect, useMemo, useRef, useState } from "react";
import type { CefrLevel } from "@helle/corpus";
import { SPEECH_RECOGNITION_CODES, translate, type UiLocale } from "@helle/i18n";
import {
  buildFluencyShadowingPool,
  evaluateSpokenShadowing,
  type DynamicShadowingDrill,
  type FsrsCardRecord,
  type SpokenShadowingEvaluation,
} from "@helle/learning-engine";
import {
  detectGermanVoiceStatus,
  openMacVoiceSettings,
  speakGermanWithSyllables,
  startGermanSpeechRecognition,
  type SpeechRecognitionSession,
} from "@helle/platform";
import { SfIcon } from "@helle/ui";

export function FluencyWorkspace({
  locale,
  audioSpeed,
  activeCefr,
  cards,
}: {
  locale: UiLocale;
  audioSpeed: 0.8 | 1.0;
  activeCefr: CefrLevel | "ALL";
  cards: Record<string, FsrsCardRecord>;
}): React.ReactElement {
  const [drillIdx, setDrillIdx] = useState(0);
  const [activeSyllableIdx, setActiveSyllableIdx] = useState(-1);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenResult, setSpokenResult] = useState<SpokenShadowingEvaluation | null>(null);
  const [sttUnavailable, setSttUnavailable] = useState(false);

  const stopPlaybackRef = useRef<(() => void) | null>(null);
  const sttSessionRef = useRef<SpeechRecognitionSession | null>(null);
  const recordStartedAtRef = useRef<number>(Date.now());
  const latestTranscriptRef = useRef<string>("");

  const voiceStatus = useMemo(() => detectGermanVoiceStatus(), []);
  const { drills, slowPriorityCount } = useMemo(
    () => buildFluencyShadowingPool(cards, activeCefr),
    [cards, activeCefr],
  );

  useEffect(() => {
    return () => {
      stopPlaybackRef.current?.();
      sttSessionRef.current?.stop();
    };
  }, []);

  const safeIdx = drills.length > 0 ? drillIdx % drills.length : 0;
  const activeDrill: DynamicShadowingDrill | undefined = drills[safeIdx];

  function selectDrill(nextIdx: number): void {
    stopPlaybackRef.current?.();
    sttSessionRef.current?.stop();
    setIsRecording(false);
    setActiveSyllableIdx(-1);
    setSpokenResult(null);
    setSttUnavailable(false);
    setDrillIdx(nextIdx);
  }

  function playKaraoke(drill: DynamicShadowingDrill, rate: number): void {
    stopPlaybackRef.current?.();
    const syllableSegments = drill.flattenedSyllables.map((s) => s.text);
    stopPlaybackRef.current = speakGermanWithSyllables(drill.plain, syllableSegments, rate, (idx) =>
      setActiveSyllableIdx(idx),
    );
  }

  function togglePronunciationCheck(drill: DynamicShadowingDrill): void {
    if (isRecording) {
      sttSessionRef.current?.stop();
      sttSessionRef.current = null;
      setIsRecording(false);
      if (latestTranscriptRef.current.trim()) {
        const evalRes = evaluateSpokenShadowing(
          latestTranscriptRef.current,
          drill.syllableWords,
          Date.now() - recordStartedAtRef.current,
        );
        setSpokenResult(evalRes);
      }
      return;
    }

    setSpokenResult(null);
    setSttUnavailable(false);
    latestTranscriptRef.current = "";
    recordStartedAtRef.current = Date.now();

    const session = startGermanSpeechRecognition({
      onTranscript: (transcript, isFinal) => {
        latestTranscriptRef.current = transcript;
        const evalRes = evaluateSpokenShadowing(
          transcript,
          drill.syllableWords,
          Date.now() - recordStartedAtRef.current,
        );
        setSpokenResult(evalRes);
        if (isFinal) {
          setIsRecording(false);
        }
      },
      onError: () => {
        setIsRecording(false);
      },
    });

    if (session.statusCode === SPEECH_RECOGNITION_CODES.UNAVAILABLE) {
      setSttUnavailable(true);
      setIsRecording(false);
      return;
    }

    sttSessionRef.current = session;
    setIsRecording(true);
  }

  const missedSet = useMemo(() => new Set(spokenResult?.missedWordIndices ?? []), [spokenResult]);

  return (
    <div className="helle-practice-stage">
      <div className="helle-row-between-wrap">
        <div>
          <h1 className="helle-page-title">{translate(locale, "fluency.title")}</h1>
          <p className="helle-subtitle">{translate(locale, "fluency.subtitle")}</p>
        </div>
        <span className="helle-tag-chip">
          {translate(locale, "fluency.poolBadge", {
            count: drills.length,
            slowCount: slowPriorityCount,
          })}
        </span>
      </div>

      {/* macOS Neural German Voice Status Banner */}
      <div
        className={
          voiceStatus.statusCode === "VOICE_STATUS_PREMIUM_READY"
            ? "helle-banner-ok helle-row-between-wrap"
            : "helle-card helle-row-between-wrap"
        }
      >
        <div className="helle-row-wrap">
          <SfIcon name="waveform" size={16} />
          <span className="helle-secondary-text">
            {translate(locale, voiceStatus.statusCode, { voice: voiceStatus.voiceName })}
          </span>
        </div>
        {voiceStatus.statusCode !== "VOICE_STATUS_PREMIUM_READY" ? (
          <button type="button" className="helle-pill-btn" onClick={() => openMacVoiceSettings()}>
            {translate(locale, "settings.openVoicePrefs")}
          </button>
        ) : null}
      </div>

      {activeDrill ? (
        <section className="helle-card helle-stack-md">
          <div className="helle-row-wrap">
            {drills.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                className="helle-pill-btn"
                data-primary={idx === safeIdx || undefined}
                onClick={() => selectDrill(idx)}
              >
                <span>
                  {d.cefr} · {translate(locale, "fluency.sequenceItem", { index: idx + 1 })}
                </span>
              </button>
            ))}
          </div>

          {/* True Syllable-by-Syllable Karaoke Stage */}
          <div className="helle-karaoke-stage" lang="de">
            {activeDrill.syllableWords.map((_, wordIdx) => {
              const wordSyllables = activeDrill.flattenedSyllables.filter(
                (s) => s.wordIndex === wordIdx,
              );
              return (
                <span
                  key={`${activeDrill.id}-w-${wordIdx}`}
                  className="helle-karaoke-word"
                  data-missed={missedSet.has(wordIdx)}
                >
                  {wordSyllables.map((syl, pos) => (
                    <React.Fragment key={syl.globalIndex}>
                      {pos > 0 ? <span aria-hidden="true">·</span> : null}
                      <span
                        className="helle-karaoke-syl"
                        data-active={activeSyllableIdx === syl.globalIndex}
                      >
                        {syl.text}
                      </span>
                    </React.Fragment>
                  ))}
                </span>
              );
            })}
          </div>

          <div className="helle-primary-meaning">{activeDrill.translation[locale]}</div>

          <div className="helle-row-wrap">
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              onClick={() => playKaraoke(activeDrill, audioSpeed)}
            >
              <SfIcon name="play.fill" size={13} />
              <span>{translate(locale, "fluency.shadow.start", { rate: audioSpeed })}</span>
            </button>
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => playKaraoke(activeDrill, 0.75)}
            >
              {translate(locale, "fluency.shadow.slow")}
            </button>
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => playKaraoke(activeDrill, 1.15)}
            >
              {translate(locale, "fluency.shadow.fast")}
            </button>
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => {
                stopPlaybackRef.current?.();
                setActiveSyllableIdx(-1);
              }}
            >
              <SfIcon name="stop.fill" size={12} />
              <span>{translate(locale, "fluency.shadow.stop")}</span>
            </button>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary={isRecording || undefined}
              onClick={() => togglePronunciationCheck(activeDrill)}
            >
              <SfIcon name={isRecording ? "stop.fill" : "mic"} size={14} />
              <span>
                {isRecording
                  ? translate(locale, "fluency.shadow.stopRecord")
                  : translate(locale, "fluency.shadow.record")}
              </span>
            </button>
          </div>

          {isRecording ? (
            <div className="helle-banner-accent">
              <span>{translate(locale, SPEECH_RECOGNITION_CODES.LISTENING)}</span>
            </div>
          ) : null}

          {sttUnavailable ? (
            <div className="helle-banner-warn">
              {translate(locale, SPEECH_RECOGNITION_CODES.UNAVAILABLE)}
            </div>
          ) : null}

          {spokenResult ? (
            <div
              className={
                spokenResult.statusCode === SPEECH_RECOGNITION_CODES.MATCHED
                  ? "helle-banner-ok helle-row-between-wrap"
                  : "helle-banner-warn helle-row-between-wrap"
              }
            >
              <span>
                {translate(locale, spokenResult.statusCode, {
                  accuracy: spokenResult.accuracyPercent,
                  transcript: spokenResult.transcript,
                })}
              </span>
              <span className="helle-meta-caption">
                {translate(locale, "fluency.metrics.rate", {
                  sps: spokenResult.syllablesPerSecond,
                })}
              </span>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="helle-card helle-stack-xs">
        <strong className="helle-section-title">
          {translate(locale, "fluency.scienceNote.title")}
        </strong>
        <p className="helle-secondary-text">{translate(locale, "fluency.scienceNote.body")}</p>
      </div>
    </div>
  );
}
