import React, { useEffect, useRef, useState } from "react";
import type { CourseUnit } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, SfIcon } from "@helle/ui";
import {
  buildAssemblyTokenPool,
  findPickedDistractors,
  isAssemblySequenceExact,
  isPersistedAssemblySolved,
} from "./course-helpers";

interface AssemblySubmissionFeedback {
  readonly kind: "solved" | "intruder" | "order";
  readonly intruders: readonly string[];
}

export function CourseStage2Assembly({
  unit,
  exerciseProgress,
  zeroTranslationMode,
  revealedHints,
  locale,
  onTogglePeek,
  onUpdateExerciseBricks,
  onGradeCard,
  onPlayAudio,
  onPrevStep,
  onNextStep,
}: {
  unit: CourseUnit;
  exerciseProgress: Readonly<Record<string, readonly number[]>>;
  zeroTranslationMode: boolean;
  revealedHints: Readonly<Record<string, boolean>>;
  locale: UiLocale;
  onTogglePeek: (key: string) => void;
  onUpdateExerciseBricks: (exerciseId: string, nextIndices: number[]) => void;
  onGradeCard?: (
    lexemeId: string,
    grade: 1 | 2 | 3 | 4,
    latencyMs: number,
    targetCharCount: number,
    wrongUserInput?: string,
  ) => void;
  onPlayAudio: (germanText: string) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
}): React.ReactElement {
  const [feedbackByEx, setFeedbackByEx] = useState<Record<string, AssemblySubmissionFeedback>>({});
  const [hadMistakeByEx, setHadMistakeByEx] = useState<Record<string, boolean>>({});
  const startedAtByExRef = useRef<Record<string, number>>({});

  useEffect(() => {
    setFeedbackByEx({});
    setHadMistakeByEx({});
    startedAtByExRef.current = {};
  }, [unit.id]);

  const solvedCount = unit.assemblyExercises.filter(
    (ex) =>
      feedbackByEx[ex.id]?.kind === "solved" ||
      isPersistedAssemblySolved(ex, exerciseProgress[ex.id]),
  ).length;

  return (
    <div className="helle-stack-md" data-testid="course-stage-2">
      <div className="helle-row-between-wrap">
        <strong>
          {translate(locale, "course.practiceTitle", {
            done: solvedCount,
            total: unit.assemblyExercises.length,
          })}
        </strong>
        <span className="helle-meta-caption">{unit.unitCoachTip[locale]}</span>
      </div>

      <div className="helle-stack-sm">
        {unit.assemblyExercises.map((ex) => {
          const pool = buildAssemblyTokenPool(ex);
          const picked = [...(exerciseProgress[ex.id] ?? [])];
          const pickedTokens = picked.map((idx) => pool[idx] ?? "");
          const persistedSolved = isPersistedAssemblySolved(ex, picked);
          const activeFeedback = feedbackByEx[ex.id];
          const isSolved = activeFeedback?.kind === "solved" || persistedSolved;
          const isWrong =
            activeFeedback !== undefined && activeFeedback.kind !== "solved" && !isSolved;
          const showInterlocutorTrans = !zeroTranslationMode || Boolean(revealedHints[ex.id]);

          function handlePickTile(poolIndex: number): void {
            if (startedAtByExRef.current[ex.id] === undefined) {
              startedAtByExRef.current[ex.id] = Date.now();
            }
            const next = [...picked, poolIndex];
            setFeedbackByEx((prev) => {
              if (!prev[ex.id]) return prev;
              const copy = { ...prev };
              delete copy[ex.id];
              return copy;
            });
            onUpdateExerciseBricks(ex.id, next);
          }

          function handleRemoveFromTray(positionInTray: number): void {
            const next = picked.filter((_, idx) => idx !== positionInTray);
            setFeedbackByEx((prev) => {
              if (!prev[ex.id]) return prev;
              const copy = { ...prev };
              delete copy[ex.id];
              return copy;
            });
            onUpdateExerciseBricks(ex.id, next);
          }

          function handleClearTray(): void {
            setFeedbackByEx((prev) => {
              if (!prev[ex.id]) return prev;
              const copy = { ...prev };
              delete copy[ex.id];
              return copy;
            });
            onUpdateExerciseBricks(ex.id, []);
          }

          function handleVerify(): void {
            const startedAt = startedAtByExRef.current[ex.id] ?? Date.now() - 2500;
            const latencyMs = Math.max(400, Date.now() - startedAt);
            if (isAssemblySequenceExact(ex, pickedTokens)) {
              setFeedbackByEx((prev) => ({
                ...prev,
                [ex.id]: { kind: "solved", intruders: [] },
              }));
              onPlayAudio(ex.targetGerman);
              onGradeCard?.(
                ex.focusLexemeId,
                hadMistakeByEx[ex.id] ? 2 : 3,
                latencyMs,
                ex.targetGerman.length,
              );
              return;
            }

            const intruders = findPickedDistractors(ex, pickedTokens);
            setHadMistakeByEx((prev) => ({ ...prev, [ex.id]: true }));
            setFeedbackByEx((prev) => ({
              ...prev,
              [ex.id]: {
                kind: intruders.length > 0 ? "intruder" : "order",
                intruders,
              },
            }));
            onGradeCard?.(
              ex.focusLexemeId,
              1,
              latencyMs,
              ex.targetGerman.length,
              pickedTokens.join(" "),
            );
          }

          return (
            <div
              key={ex.id}
              className="helle-inset-well helle-stack-sm"
              data-testid={`assembly-card-${ex.id}`}
            >
              {/* Interlocutor German Line + Audio */}
              <div className="helle-row-between-wrap">
                <strong lang="de">{ex.interlocutorDe}</strong>
                <div className="helle-row-wrap">
                  {zeroTranslationMode ? (
                    <button
                      type="button"
                      className="helle-pill-btn"
                      data-testid={`peek-meaning-${ex.id}`}
                      onClick={() => onTogglePeek(ex.id)}
                    >
                      {showInterlocutorTrans
                        ? translate(locale, "course.zeroTrans.hide")
                        : translate(locale, "course.zeroTrans.peek")}
                    </button>
                  ) : null}
                  <AudioIconButton
                    germanText={isSolved ? ex.targetGerman : ex.interlocutorDe}
                    locale={locale}
                    onPlay={() => onPlayAudio(isSolved ? ex.targetGerman : ex.interlocutorDe)}
                  />
                </div>
              </div>

              {showInterlocutorTrans ? (
                <div className="helle-secondary-text">{ex.interlocutorTranslation[locale]}</div>
              ) : null}

              {/* Pure Visual Icons + Communicative Meaning Goal (Zero German Word Leaks) */}
              <div className="helle-row-wrap">
                {ex.situationIcons.map((icon, cIdx) => (
                  <span key={`${ex.id}-icon-${cIdx}`} className="helle-tag-chip">
                    {icon}
                  </span>
                ))}
                <span className="helle-secondary-text">
                  <strong>{translate(locale, "course.practiceGoalLabel")}</strong>{" "}
                  {ex.replyIntent[locale]}
                </span>
              </div>

              <span className="helle-meta-caption">
                {translate(locale, "course.practiceInstruction")}
              </span>

              {/* Assembled Brick Tray */}
              <div
                className="helle-brick-tray"
                data-testid={`assembly-tray-${ex.id}`}
                data-solved={isSolved || undefined}
                data-wrong={isWrong || undefined}
                lang="de"
              >
                {picked.length === 0 ? (
                  <span className="helle-meta-caption">...</span>
                ) : (
                  picked.map((poolIdx, pos) => {
                    const tok = pool[poolIdx] ?? "";
                    const flaggedIntruder = activeFeedback?.intruders.includes(tok) ?? false;
                    return (
                      <button
                        key={`${ex.id}-picked-${poolIdx}-${pos}`}
                        type="button"
                        className={flaggedIntruder ? "helle-diff-brick" : "helle-pill-btn"}
                        data-primary={flaggedIntruder ? undefined : "true"}
                        data-divergent={flaggedIntruder || undefined}
                        onClick={() => handleRemoveFromTray(pos)}
                      >
                        {tok}
                      </button>
                    );
                  })
                )}
                {picked.length > 0 ? (
                  <span className="helle-meta-caption">{ex.punctuation}</span>
                ) : null}
              </div>

              {/* Lowercase / Punctuation-Free Shuffled Word Bank + Distractors */}
              <div className="helle-row-wrap" data-testid={`assembly-bank-${ex.id}`} lang="de">
                {pool.map((brick, poolIdx) => {
                  const used = picked.includes(poolIdx);
                  return (
                    <button
                      key={`${ex.id}-src-${poolIdx}`}
                      type="button"
                      className="helle-pill-btn"
                      disabled={used}
                      onClick={() => handlePickTile(poolIdx)}
                    >
                      {brick}
                    </button>
                  );
                })}
              </div>

              {/* Explicit Verify & Clear Controls */}
              <div className="helle-row-wrap">
                <button
                  type="button"
                  className="helle-pill-btn"
                  data-primary="true"
                  data-testid={`check-assembly-${ex.id}`}
                  disabled={picked.length === 0}
                  onClick={handleVerify}
                >
                  <SfIcon name="checkmark.seal" size={13} />
                  <span>{translate(locale, "course.practiceCheck")}</span>
                </button>
                {picked.length > 0 ? (
                  <button type="button" className="helle-pill-btn" onClick={handleClearTray}>
                    <SfIcon name="arrow.counterclockwise" size={12} />
                    <span>{translate(locale, "practice.bricks.clear")}</span>
                  </button>
                ) : null}
              </div>

              {/* Targeted Feedback */}
              {isSolved ? (
                <div className="helle-tag-ok" data-testid={`assembly-solved-${ex.id}`}>
                  {translate(locale, "course.practiceSolved", {
                    sentence: ex.targetGerman,
                  })}
                </div>
              ) : activeFeedback?.kind === "intruder" ? (
                <div className="helle-tag-warn" data-testid={`assembly-feedback-${ex.id}`}>
                  {translate(locale, "course.practiceIntruderWarn", {
                    intruders: activeFeedback.intruders.join(", "),
                    hint: ex.coachingHint[locale],
                  })}
                </div>
              ) : activeFeedback?.kind === "order" ? (
                <div className="helle-tag-warn" data-testid={`assembly-feedback-${ex.id}`}>
                  {translate(locale, "course.practiceOrderWarn", {
                    hint: ex.coachingHint[locale],
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="helle-row-between-wrap">
        <button type="button" className="helle-pill-btn" onClick={onPrevStep}>
          {translate(locale, "course.step.prev")}
        </button>
        <button
          type="button"
          className="helle-pill-btn"
          data-primary="true"
          data-testid="course-next-to-step3"
          onClick={onNextStep}
        >
          <span>{translate(locale, "course.step.next")}</span>
          <SfIcon name="arrow.right" size={13} />
        </button>
      </div>
    </div>
  );
}
