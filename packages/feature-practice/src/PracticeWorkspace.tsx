import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ADJECTIVE_BY_ID,
  CALIBRATION_BANDS,
  DEFAULT_PRECHECKED_CALIBRATION_IDS,
  DERIVED_VERB_BY_ID,
  FOUNDATION_BY_ID,
  NOUN_BY_ID,
  PREFIX_BY_RAW,
  type CefrLevel,
  type DerivedVerb,
} from "@helle/corpus";
import { ANSWER_OUTCOME_CODES, PRODUCTION_TIER_CODES, translate, type UiLocale } from "@helle/i18n";
import {
  buildGraduatedProductionPrompt,
  buildInterleavedSessionQueue,
  estimateRetrievabilityPercent,
  evaluateWrittenGerman,
  type ConfusionEdge,
  type FsrsCardRecord,
  type PracticeQueueTurn,
  type WrittenEvaluation,
} from "@helle/learning-engine";
import { startGermanSpeechRecognition, type SpeechRecognitionSession } from "@helle/platform";
import { AudioIconButton, MagneticVerbBrick, SfIcon } from "@helle/ui";

function resolveCalibrationItemDisplay(
  lexemeId: string,
  locale: UiLocale,
): { syllables: string; meaning: string } | null {
  const verb = DERIVED_VERB_BY_ID.get(lexemeId);
  if (verb) {
    return { syllables: verb.syllables, meaning: verb.natural[locale] };
  }
  const noun = NOUN_BY_ID.get(lexemeId);
  if (noun) {
    return { syllables: `${noun.article} ${noun.syllables}`, meaning: noun.meaning[locale] };
  }
  const adj = ADJECTIVE_BY_ID.get(lexemeId);
  if (adj) {
    return { syllables: adj.syllables, meaning: adj.meaning[locale] };
  }
  const fnd = FOUNDATION_BY_ID.get(lexemeId);
  if (fnd) {
    return { syllables: fnd.syllables, meaning: fnd.meaning[locale] };
  }
  return null;
}

export function PracticeWorkspace({
  locale,
  calibrationCompleted,
  zeroTranslationMode = true,
  activeCefr,
  activeCornelsenTopicId,
  cards,
  confusions,
  onCompleteCalibration,
  onReopenCalibration,
  onGradeCard,
  onPlayAudio,
}: {
  locale: UiLocale;
  calibrationCompleted: boolean;
  zeroTranslationMode?: boolean;
  activeCefr: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
  onCompleteCalibration: (knownIds: string[]) => void;
  onReopenCalibration: () => void;
  onGradeCard: (
    lexemeId: string,
    grade: 1 | 2 | 3 | 4,
    latencyMs: number,
    targetCharCount: number,
    wrongUserInput?: string,
  ) => void;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [checkedKnown, setCheckedKnown] = useState<Set<string>>(() => {
    const existingIds = Object.keys(cards);
    return new Set(existingIds.length > 0 ? existingIds : DEFAULT_PRECHECKED_CALIBRATION_IDS);
  });

  const [turnStep, setTurnStep] = useState(0);
  const [lockedTurn, setLockedTurn] = useState<PracticeQueueTurn | null>(null);
  const [assembledIndices, setAssembledIndices] = useState<number[]>([]);
  const [writtenInput, setWrittenInput] = useState("");
  const [submittedText, setSubmittedText] = useState("");
  const [evaluation, setEvaluation] = useState<WrittenEvaluation | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<0 | 1 | null>(null);
  const [selectedContrastId, setSelectedContrastId] = useState<string | null>(null);
  const [isListeningDictation, setIsListeningDictation] = useState(false);
  const [peekMeaning, setPeekMeaning] = useState(false);

  const sttSessionRef = useRef<SpeechRecognitionSession | null>(null);
  const promptShownAtRef = useRef<number>(Date.now());

  useEffect(() => {
    return () => {
      sttSessionRef.current?.stop();
    };
  }, []);

  const queueSummary = useMemo(
    () =>
      buildInterleavedSessionQueue({
        cards,
        confusions,
        activeCefr,
        activeCornelsenTopicId,
      }),
    [cards, confusions, activeCefr, activeCornelsenTopicId],
  );

  const liveTurn =
    queueSummary.turns.length > 0
      ? queueSummary.turns[turnStep % queueSummary.turns.length]
      : undefined;
  const activeTurn = lockedTurn ?? liveTurn;

  function resetTurnInteraction(): void {
    sttSessionRef.current?.stop();
    sttSessionRef.current = null;
    setIsListeningDictation(false);
    setLockedTurn(null);
    setAssembledIndices([]);
    setWrittenInput("");
    setSubmittedText("");
    setEvaluation(null);
    setSelectedChoice(null);
    setSelectedContrastId(null);
    setPeekMeaning(false);
    promptShownAtRef.current = Date.now();
    setTurnStep((s) => s + 1);
  }

  // Reset locked turn when global sidebar filters change
  useEffect(() => {
    setLockedTurn(null);
    setAssembledIndices([]);
    setWrittenInput("");
    setEvaluation(null);
    setSelectedChoice(null);
    setSelectedContrastId(null);
    setPeekMeaning(false);
    promptShownAtRef.current = Date.now();
  }, [activeCefr, activeCornelsenTopicId]);

  if (!calibrationCompleted) {
    return (
      <div className="helle-practice-stage">
        <div className="helle-card helle-stack-md">
          <h1 className="helle-page-title">{translate(locale, "practice.calibration.title")}</h1>
          <p className="helle-subtitle">{translate(locale, "practice.calibration.desc")}</p>

          <div className="helle-stack-sm">
            {CALIBRATION_BANDS.map((band) => (
              <div key={band.cefr} className="helle-cal-band">
                <div className="helle-row-between-wrap">
                  <strong className="helle-section-title">
                    {translate(locale, "practice.calibration.bandLabel", {
                      cefr: band.cefr,
                      range: band.rankRangeLabel,
                    })}
                  </strong>
                  <button
                    type="button"
                    className="helle-pill-btn"
                    onClick={() => {
                      const next = new Set(checkedKnown);
                      for (const id of band.sampleLexemeIds) {
                        next.add(id);
                      }
                      setCheckedKnown(next);
                    }}
                  >
                    {translate(locale, "practice.calibration.selectAllBand", { cefr: band.cefr })}
                  </button>
                </div>

                <div className="helle-cal-grid">
                  {band.sampleLexemeIds.map((lexId) => {
                    const display = resolveCalibrationItemDisplay(lexId, locale);
                    if (!display) return null;
                    const checked = checkedKnown.has(lexId);
                    return (
                      <label key={lexId} className="helle-cal-check" data-checked={checked}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const next = new Set(checkedKnown);
                            if (checked) next.delete(lexId);
                            else next.add(lexId);
                            setCheckedKnown(next);
                          }}
                        />
                        <div className="helle-stack-xs">
                          <strong lang="de">{display.syllables}</strong>
                          <span className="helle-secondary-text">{display.meaning}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              onClick={() => onCompleteCalibration([...checkedKnown])}
            >
              <SfIcon name="checkmark.seal" size={15} />
              <span>
                {translate(locale, "practice.calibration.apply", {
                  count: checkedKnown.size,
                })}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  function renderTurnBody(turn: PracticeQueueTurn): React.ReactElement {
    if (turn.kind === "VANPATTEN") {
      const vp = turn.item;
      return (
        <section className="helle-card helle-stack-md">
          <div className="helle-row-between-wrap">
            <span className="helle-tag-chip">{translate(locale, "practice.vanpatten.badge")}</span>
            <AudioIconButton
              germanText={vp.germanSentence}
              locale={locale}
              onPlay={() => onPlayAudio(vp.germanSentence)}
            />
          </div>

          <div className="helle-german-hero" lang="de">
            {vp.germanSentence}
          </div>
          <div className="helle-primary-meaning">{vp.question[locale]}</div>

          <div className="helle-grid-2">
            {([0, 1] as const).map((choiceIdx) => {
              const label = vp.options[choiceIdx][locale];
              const isPicked = selectedChoice === choiceIdx;
              const isCorrect = vp.correctOptionIndex === choiceIdx;
              const stateAttr =
                selectedChoice === null
                  ? undefined
                  : isCorrect
                    ? "correct"
                    : isPicked
                      ? "wrong"
                      : undefined;
              return (
                <button
                  key={choiceIdx}
                  type="button"
                  className="helle-vp-option"
                  data-state={stateAttr}
                  onClick={() => setSelectedChoice(choiceIdx)}
                >
                  {choiceIdx === 0 ? "A" : "B"}. {label}
                </button>
              );
            })}
          </div>

          {selectedChoice !== null ? (
            <div className="helle-inset-well helle-stack-sm">
              <strong className="helle-tag-ok" lang="de">
                {translate(locale, "practice.vanpatten.cueDetected", {
                  cue: vp.highlightedCue,
                })}
              </strong>
              <div className="helle-secondary-text">{vp.explanation[locale]}</div>
              <div>
                <button
                  type="button"
                  className="helle-pill-btn"
                  data-primary="true"
                  onClick={resetTurnInteraction}
                >
                  <span>{translate(locale, "practice.next")}</span>
                  <SfIcon name="arrow.right" size={13} />
                </button>
              </div>
            </div>
          ) : null}
        </section>
      );
    }

    if (turn.kind === "CONTRASTIVE_PAIR") {
      const swapOrder = (turn.target.id.length + turnStep) % 2 === 1;
      const options: [DerivedVerb, DerivedVerb] = swapOrder
        ? [turn.distractor, turn.target]
        : [turn.target, turn.distractor];

      return (
        <section className="helle-card helle-stack-md">
          <div className="helle-row-between-wrap">
            <span className="helle-tag-warn">{translate(locale, "practice.confusion.badge")}</span>
            <span className="helle-meta-caption">{turn.target.cefr}</span>
          </div>

          <div className="helle-stack-xs">
            <span className="helle-secondary-text">
              {translate(locale, "practice.confusion.prompt")}
            </span>
            <div className="helle-german-hero">{turn.target.natural[locale]}</div>
          </div>

          <div className="helle-grid-2">
            {options.map((candidate) => {
              const pfx = PREFIX_BY_RAW.get(candidate.prefix);
              const isTarget = candidate.id === turn.target.id;
              const isPicked = selectedContrastId === candidate.id;
              const stateAttr =
                selectedContrastId === null
                  ? undefined
                  : isTarget
                    ? "correct"
                    : isPicked
                      ? "wrong"
                      : undefined;

              return (
                <div
                  key={candidate.id}
                  className="helle-vp-option helle-stack-sm"
                  data-state={stateAttr}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      if (selectedContrastId === null) {
                        setLockedTurn(turn);
                        setSelectedContrastId(candidate.id);
                        const latency = Date.now() - promptShownAtRef.current;
                        onGradeCard(
                          turn.target.id,
                          isTarget ? 3 : 1,
                          latency,
                          turn.target.verb.length,
                          isTarget ? undefined : candidate.id,
                        );
                      }
                    }
                  }}
                  onClick={() => {
                    if (selectedContrastId !== null) return;
                    setLockedTurn(turn);
                    setSelectedContrastId(candidate.id);
                    const latency = Date.now() - promptShownAtRef.current;
                    onGradeCard(
                      turn.target.id,
                      isTarget ? 3 : 1,
                      latency,
                      turn.target.verb.length,
                      isTarget ? undefined : candidate.id,
                    );
                  }}
                >
                  <div className="helle-row-between">
                    <MagneticVerbBrick
                      verb={candidate}
                      prefixSvgPath={pfx?.svgPath}
                      showDots={true}
                      locale={locale}
                      selected={isPicked}
                      interactive={false}
                    />
                    <AudioIconButton
                      germanText={candidate.verb}
                      locale={locale}
                      onPlay={() => onPlayAudio(candidate.verb)}
                    />
                  </div>
                  <div className="helle-meta-caption" lang="de">
                    {translate(locale, "practice.confusion.perfektLabel", {
                      aux: candidate.auxiliary,
                      partizip: candidate.partizipII,
                    })}
                  </div>
                  {selectedContrastId !== null ? (
                    <div className="helle-secondary-text">
                      <strong>{candidate.natural[locale]}</strong> ·{" "}
                      <span lang="de">{candidate.clauses.hauptsatz.germanPlain}</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {selectedContrastId !== null ? (
            <div>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={resetTurnInteraction}
              >
                <span>{translate(locale, "practice.next")}</span>
                <SfIcon name="arrow.right" size={13} />
              </button>
            </div>
          ) : null}
        </section>
      );
    }

    const prodLexeme = turn.lexeme;
    const card = cards[prodLexeme.id];
    const spec = buildGraduatedProductionPrompt(prodLexeme, card, locale);
    const retrievability = card ? estimateRetrievabilityPercent(card) : 0;

    function submitProductionAnswer(answerText: string): void {
      if (!answerText.trim()) return;
      setLockedTurn(turn);
      setSubmittedText(answerText);
      const res = evaluateWrittenGerman(
        answerText,
        spec.expectedTargetText,
        spec.separablePrefixHint,
      );
      setEvaluation(res);
    }

    function finalizeWithGrade(grade: 1 | 2 | 3 | 4): void {
      const latency = Date.now() - promptShownAtRef.current;
      onGradeCard(
        prodLexeme.id,
        grade,
        latency,
        spec.expectedTargetText.length,
        grade === 1 ? submittedText : undefined,
      );
      resetTurnInteraction();
    }

    function toggleDictation(): void {
      if (isListeningDictation) {
        sttSessionRef.current?.stop();
        sttSessionRef.current = null;
        setIsListeningDictation(false);
        return;
      }
      const session = startGermanSpeechRecognition({
        onTranscript: (transcript, isFinal) => {
          setWrittenInput(transcript);
          if (isFinal) {
            setIsListeningDictation(false);
          }
        },
        onError: () => {
          setIsListeningDictation(false);
        },
      });
      if (session.statusCode === "STT_STATUS_LISTENING") {
        sttSessionRef.current = session;
        setIsListeningDictation(true);
      }
    }

    const assembledAnswer = assembledIndices
      .map((i) => spec.shuffledBricks[i] ?? "")
      .filter(Boolean)
      .join(" ");

    const currentAnswerCandidate =
      spec.tier === PRODUCTION_TIER_CODES.BRICK_ASSEMBLY ? assembledAnswer : writtenInput;

    return (
      <section className="helle-card helle-stack-md">
        <div className="helle-row-between-wrap">
          <span className="helle-tag-chip">{translate(locale, spec.tier)}</span>
          <span className="helle-meta-caption">
            {translate(locale, "practice.fsrs.meta", {
              cefr: spec.cefr,
              stability: card ? Math.round(card.stability) : 0,
              retrievability,
            })}
          </span>
        </div>

        {zeroTranslationMode ? (
          <div className="helle-stack-xs">
            <div className="helle-row-between-wrap">
              <div className="helle-german-hero" lang="de">
                {spec.directGermanStimulus}
              </div>
              <button
                type="button"
                className="helle-pill-btn"
                data-testid="practice-peek-meaning"
                onClick={() => setPeekMeaning((v) => !v)}
              >
                {translate(locale, peekMeaning ? "course.zeroTrans.hide" : "course.zeroTrans.peek")}
              </button>
            </div>
            <div className="helle-row-wrap" lang="de">
              {spec.visualConceptCues.map((cue, cueIdx) => (
                <span key={`${cue}-${cueIdx}`} className="helle-tag-chip">
                  {cue}
                </span>
              ))}
            </div>
            {peekMeaning ? (
              <div className="helle-secondary-text">
                <strong>{spec.promptMeaning}</strong> ·{" "}
                {translate(locale, "practice.brickHint", {
                  hint: spec.morphHint,
                  meta: spec.morphMeta,
                })}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="helle-stack-xs">
            <div className="helle-german-hero">{spec.promptMeaning}</div>
            <div className="helle-secondary-text">
              {translate(locale, "practice.brickHint", {
                hint: spec.morphHint,
                meta: spec.morphMeta,
              })}
            </div>
          </div>
        )}

        {spec.tier === PRODUCTION_TIER_CODES.BRICK_ASSEMBLY ? (
          <div className="helle-stack-sm">
            <span className="helle-secondary-text">
              {translate(locale, "practice.bricks.instruction")}
            </span>

            <div className="helle-brick-tray" lang="de">
              {assembledIndices.map((sourceIdx, pos) => (
                <button
                  key={`assembled-${sourceIdx}-${pos}`}
                  type="button"
                  className="helle-brick-chip"
                  data-assembled="true"
                  onClick={() => {
                    if (evaluation) return;
                    setAssembledIndices((prev) => prev.filter((_, idx) => idx !== pos));
                  }}
                >
                  {spec.shuffledBricks[sourceIdx]}
                </button>
              ))}
            </div>

            <div className="helle-row-wrap" lang="de">
              {spec.shuffledBricks.map((brick, idx) => {
                const used = assembledIndices.includes(idx);
                return (
                  <button
                    key={`pool-${brick}-${idx}`}
                    type="button"
                    className="helle-brick-chip"
                    disabled={used || evaluation !== null}
                    onClick={() => setAssembledIndices((prev) => [...prev, idx])}
                  >
                    {brick}
                  </button>
                );
              })}
            </div>

            <div className="helle-row-wrap">
              <button
                type="button"
                className="helle-pill-btn"
                disabled={assembledIndices.length === 0 || evaluation !== null}
                onClick={() => setAssembledIndices((prev) => prev.slice(0, -1))}
              >
                {translate(locale, "practice.bricks.undo")}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                disabled={assembledIndices.length === 0 || evaluation !== null}
                onClick={() => setAssembledIndices([])}
              >
                {translate(locale, "practice.bricks.clear")}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                disabled={assembledIndices.length === 0 || evaluation !== null}
                onClick={() => submitProductionAnswer(assembledAnswer)}
              >
                {translate(locale, "practice.check")}
              </button>
            </div>
          </div>
        ) : spec.tier === PRODUCTION_TIER_CODES.MORPHEME_CLOZE ? (
          <div className="helle-stack-sm">
            <span className="helle-secondary-text">
              {translate(locale, "practice.cloze.instruction")}
            </span>
            <div className="helle-cloze-box" lang="de">
              {spec.clozeBefore ? <span>{spec.clozeBefore}</span> : null}
              <input
                type="text"
                lang="de"
                className="helle-cloze-input"
                aria-label={translate(locale, "practice.cloze.instruction")}
                value={writtenInput}
                onChange={(e) => setWrittenInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitProductionAnswer(writtenInput);
                }}
              />
              {spec.clozeAfter ? <span>{spec.clozeAfter}</span> : null}
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={() => submitProductionAnswer(writtenInput)}
              >
                {translate(locale, "practice.check")}
              </button>
            </div>
          </div>
        ) : (
          <div className="helle-row-wrap">
            <input
              type="text"
              lang="de"
              className="helle-mac-input"
              value={writtenInput}
              onChange={(e) => setWrittenInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitProductionAnswer(writtenInput);
              }}
              placeholder={translate(locale, "practice.writing.placeholder")}
            />
            <button type="button" className="helle-pill-btn" onClick={toggleDictation}>
              <SfIcon name={isListeningDictation ? "stop.fill" : "mic"} size={14} />
              <span>{translate(locale, "practice.speakAnswer")}</span>
            </button>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              onClick={() => submitProductionAnswer(currentAnswerCandidate)}
            >
              {translate(locale, "practice.check")}
            </button>
          </div>
        )}

        {evaluation ? (
          <div
            className={
              evaluation.outcome === ANSWER_OUTCOME_CODES.GRAMMAR_MISMATCH ||
              evaluation.outcome === ANSWER_OUTCOME_CODES.ABLAUT_TENSE_MIXUP ||
              evaluation.outcome === ANSWER_OUTCOME_CODES.UNSPLIT_SEPARABLE
                ? "helle-banner-warn helle-stack-sm"
                : "helle-banner-ok helle-stack-sm"
            }
          >
            <div className="helle-row-between-wrap">
              <strong>
                {translate(locale, evaluation.outcome, {
                  expected: spec.expectedTargetText.replace(/[.!?]+$/, ""),
                })}
              </strong>
              <AudioIconButton
                germanText={spec.fullGermanSentence}
                locale={locale}
                label={translate(locale, "inspector.listen")}
                onPlay={() => onPlayAudio(spec.fullGermanSentence)}
              />
            </div>

            {/* Single-Brick Amber Differential Feedback */}
            <div className="helle-row-wrap" lang="de">
              {evaluation.bricks.map((brick, idx) => (
                <span
                  key={`${brick.expectedToken}-${idx}`}
                  className="helle-diff-brick"
                  data-divergent={brick.isDivergent}
                >
                  {brick.expectedToken}
                </span>
              ))}
            </div>

            <div className="helle-row-wrap">
              {(
                [
                  [1, "practice.grade.again"],
                  [2, "practice.grade.hard"],
                  [3, "practice.grade.good"],
                  [4, "practice.grade.easy"],
                ] as const
              ).map(([g, labelKey]) => (
                <button
                  key={g}
                  type="button"
                  className="helle-pill-btn"
                  data-primary={g === evaluation.suggestedFsrsGrade || undefined}
                  onClick={() => finalizeWithGrade(g)}
                >
                  {translate(locale, labelKey)}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <div className="helle-practice-stage">
      <div className="helle-row-between-wrap">
        <div className="helle-stack-xs">
          <h1 className="helle-page-title">{translate(locale, "practice.session.title")}</h1>
          <span className="helle-secondary-text">
            {translate(locale, "practice.queue.stats", {
              due: queueSummary.dueCount,
              fresh: queueSummary.freshCount,
              confusions: queueSummary.confusionCount,
            })}
          </span>
        </div>

        <button type="button" className="helle-pill-btn" onClick={onReopenCalibration}>
          <SfIcon name="arrow.counterclockwise" size={13} />
          <span>{translate(locale, "practice.calibration.reopen")}</span>
        </button>
      </div>

      {activeTurn ? renderTurnBody(activeTurn) : null}

      {(() => {
        const filteredConfusions = confusions.filter((edge) => {
          if (activeCefr === "ALL") return true;
          const lCefr =
            DERIVED_VERB_BY_ID.get(edge.leftId)?.cefr ?? NOUN_BY_ID.get(edge.leftId)?.cefr;
          const rCefr =
            DERIVED_VERB_BY_ID.get(edge.rightId)?.cefr ?? NOUN_BY_ID.get(edge.rightId)?.cefr;
          return lCefr === activeCefr || rCefr === activeCefr;
        });
        if (filteredConfusions.length === 0) return null;
        return (
          <section className="helle-card helle-stack-sm">
            <span className="helle-meta-caption">
              {translate(locale, "practice.confusion.passiveTitle", {
                count: filteredConfusions.reduce((acc, c) => acc + c.occurrences, 0),
              })}
            </span>
            <div className="helle-grid-auto-cards">
              {filteredConfusions.slice(0, 4).map((edge) => {
                const leftV = DERIVED_VERB_BY_ID.get(edge.leftId);
                const rightV = DERIVED_VERB_BY_ID.get(edge.rightId);
                const leftN = NOUN_BY_ID.get(edge.leftId);
                const rightN = NOUN_BY_ID.get(edge.rightId);
                const leftTitle = leftV
                  ? leftV.syllables
                  : leftN
                    ? `${leftN.article} ${leftN.syllables}`
                    : edge.leftId;
                const rightTitle = rightV
                  ? rightV.syllables
                  : rightN
                    ? `${rightN.article} ${rightN.syllables}`
                    : edge.rightId;
                const leftMeaning = leftV
                  ? leftV.natural[locale]
                  : leftN
                    ? leftN.meaning[locale]
                    : "";
                const rightMeaning = rightV
                  ? rightV.natural[locale]
                  : rightN
                    ? rightN.meaning[locale]
                    : "";

                return (
                  <div key={edge.pairKey} className="helle-inset-well helle-stack-xs">
                    <div className="helle-row-between">
                      <strong lang="de">
                        {leftTitle} / {rightTitle}
                      </strong>
                      <span className="helle-tag-warn">{edge.occurrences}x</span>
                    </div>
                    <div className="helle-secondary-text">
                      {leftMeaning} · {rightMeaning}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}
    </div>
  );
}
