import React, { useEffect, useRef, useState } from "react";
import type { CourseUnit } from "@helle/corpus";
import { ANSWER_OUTCOME_CODES, translate, type UiLocale } from "@helle/i18n";
import type { WrittenEvaluation } from "@helle/learning-engine";
import { AudioIconButton, SfIcon } from "@helle/ui";
import { evaluateRecallAttempt } from "./course-helpers";

export function CourseStage3Recall({
  unit,
  exerciseProgress,
  locale,
  onMarkRecallSolved,
  onGradeCard,
  onPlayAudio,
  onPrevStep,
  onNextStep,
}: {
  unit: CourseUnit;
  exerciseProgress: Readonly<Record<string, readonly number[]>>;
  locale: UiLocale;
  onMarkRecallSolved: (recallId: string) => void;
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
  const [inputsById, setInputsById] = useState<Record<string, string>>({});
  const [evalById, setEvalById] = useState<Record<string, WrittenEvaluation>>({});
  const [hadErrorById, setHadErrorById] = useState<Record<string, boolean>>({});
  const startedAtByIdRef = useRef<Record<string, number>>({});

  useEffect(() => {
    setInputsById({});
    setEvalById({});
    setHadErrorById({});
    startedAtByIdRef.current = {};
  }, [unit.id]);

  const solvedCount = unit.recallExercises.filter(
    (ex) => exerciseProgress[ex.id]?.[0] === 1 || evalById[ex.id]?.preserveGrammarCredit === true,
  ).length;

  return (
    <div className="helle-stack-md" data-testid="course-stage-3">
      <div className="helle-row-between-wrap">
        <strong>
          {translate(locale, "course.recallTitle", {
            done: solvedCount,
            total: unit.recallExercises.length,
          })}
        </strong>
        <span className="helle-meta-caption">{translate(locale, "course.recallInstruction")}</span>
      </div>

      <div className="helle-stack-sm">
        {unit.recallExercises.map((ex) => {
          const persistedSolved = exerciseProgress[ex.id]?.[0] === 1;
          const evaluation = evalById[ex.id];
          const isSolved = persistedSolved || evaluation?.preserveGrammarCredit === true;
          const inputValue =
            inputsById[ex.id] !== undefined
              ? inputsById[ex.id]
              : persistedSolved
                ? ex.expectedAnswerDe
                : "";
          const parts = ex.clozeTemplateDe.split("___");
          const beforeText = parts[0] ?? "";
          const afterText = parts.slice(1).join("___");

          function handleCheck(): void {
            const trimmed = (inputValue ?? "").trim();
            if (trimmed.length === 0) {
              return;
            }
            const startedAt = startedAtByIdRef.current[ex.id] ?? Date.now() - 2200;
            const latencyMs = Math.max(400, Date.now() - startedAt);
            const result = evaluateRecallAttempt(ex, trimmed);
            setEvalById((prev) => ({ ...prev, [ex.id]: result }));

            if (result.preserveGrammarCredit) {
              onMarkRecallSolved(ex.id);
              onPlayAudio(ex.fullSentenceDe);
              onGradeCard?.(
                ex.focusLexemeId,
                hadErrorById[ex.id] ? 2 : 3,
                latencyMs,
                ex.expectedAnswerDe.length,
              );
            } else {
              setHadErrorById((prev) => ({ ...prev, [ex.id]: true }));
              onGradeCard?.(ex.focusLexemeId, 1, latencyMs, ex.expectedAnswerDe.length, trimmed);
            }
          }

          return (
            <div
              key={ex.id}
              className="helle-inset-well helle-stack-sm"
              data-testid={`recall-card-${ex.id}`}
            >
              {ex.interlocutorDe ? (
                <div className="helle-row-between-wrap">
                  <strong lang="de">{ex.interlocutorDe}</strong>
                  <AudioIconButton
                    germanText={isSolved ? ex.fullSentenceDe : ex.interlocutorDe}
                    locale={locale}
                    onPlay={() =>
                      onPlayAudio(isSolved ? ex.fullSentenceDe : (ex.interlocutorDe ?? ""))
                    }
                  />
                </div>
              ) : null}

              <div className="helle-secondary-text">{ex.cuePrompt[locale]}</div>

              <div className="helle-cloze-box" lang="de">
                {beforeText ? <span className="helle-primary-meaning">{beforeText}</span> : null}
                <input
                  type="text"
                  className="helle-cloze-input"
                  data-testid={`recall-input-${ex.id}`}
                  aria-label={ex.cuePrompt[locale]}
                  placeholder={translate(locale, "course.recallPlaceholder")}
                  value={inputValue}
                  onFocus={() => {
                    if (startedAtByIdRef.current[ex.id] === undefined) {
                      startedAtByIdRef.current[ex.id] = Date.now();
                    }
                  }}
                  onChange={(ev) => {
                    if (startedAtByIdRef.current[ex.id] === undefined) {
                      startedAtByIdRef.current[ex.id] = Date.now();
                    }
                    const val = ev.target.value;
                    setInputsById((prev) => ({ ...prev, [ex.id]: val }));
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter") {
                      ev.preventDefault();
                      handleCheck();
                    }
                  }}
                />
                {afterText ? <span className="helle-primary-meaning">{afterText}</span> : null}
                <button
                  type="button"
                  className="helle-pill-btn"
                  data-primary="true"
                  data-testid={`check-recall-${ex.id}`}
                  disabled={(inputValue ?? "").trim().length === 0}
                  onClick={handleCheck}
                >
                  {translate(locale, "course.recallCheck")}
                </button>
              </div>

              {isSolved ? (
                <div className="helle-tag-ok" data-testid={`recall-solved-${ex.id}`}>
                  {evaluation && evaluation.outcome !== ANSWER_OUTCOME_CODES.EXACT_MATCH
                    ? translate(locale, "course.recallSolvedDyslexia", {
                        expected: ex.expectedAnswerDe,
                        sentence: ex.fullSentenceDe,
                      })
                    : translate(locale, "course.recallSolvedExact", {
                        sentence: ex.fullSentenceDe,
                      })}
                </div>
              ) : evaluation ? (
                <div className="helle-tag-warn" data-testid={`recall-feedback-${ex.id}`}>
                  {translate(locale, "course.recallWrong", {
                    explanation: ex.explanation[locale],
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
          data-testid="course-next-to-step4"
          onClick={onNextStep}
        >
          <span>{translate(locale, "course.step.next")}</span>
          <SfIcon name="arrow.right" size={13} />
        </button>
      </div>
    </div>
  );
}
