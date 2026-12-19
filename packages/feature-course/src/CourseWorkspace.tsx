import React, { useEffect, useMemo, useState } from "react";
import {
  COURSE_SPIRAL_STAGES,
  COURSE_UNIT_BY_ID,
  COURSE_UNITS,
  GRAMMAR_MODULE_BY_ID,
  normalizeCourseUnitId,
  VERB_ROOT_BY_ID,
  type CourseUnit,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import type { FsrsCardRecord } from "@helle/learning-engine";
import { AudioIconButton, MacSegmentedControl, MacSwitch, SfIcon } from "@helle/ui";
import {
  isPersistedAssemblySolved,
  resolveUnitLexemeCard,
  type ResolvedEssentialCard,
} from "./course-helpers";
import { CourseStage1Discovery } from "./CourseStage1Discovery";
import { CourseStage2Assembly } from "./CourseStage2Assembly";
import { CourseStage3Recall } from "./CourseStage3Recall";

export type UnitLessonStep = "step1" | "step2" | "step3" | "step4";

export function CourseWorkspace({
  activeUnitId,
  activeStep,
  exerciseProgress,
  completedUnitIds,
  cards = {},
  sidebarOpen = true,
  selectedLexemeId = null,
  showDots,
  zeroTranslationMode = true,
  locale,
  onSelectUnit,
  onChangeStep,
  onUpdateExerciseProgress,
  onGradeCard,
  onCompleteUnit,
  onToggleZeroTranslation,
  onOpenGrammarModule,
  onOpenRootInTree,
  onInspectLexeme,
  onPlayAudio,
}: {
  activeUnitId: string;
  activeStep?: UnitLessonStep;
  exerciseProgress?: Readonly<Record<string, readonly number[]>>;
  completedUnitIds: readonly string[];
  cards?: Readonly<Record<string, FsrsCardRecord>>;
  sidebarOpen?: boolean;
  selectedLexemeId?: string | null;
  showDots: boolean;
  zeroTranslationMode?: boolean;
  locale: UiLocale;
  onSelectUnit: (unitId: string) => void;
  onChangeStep?: (step: UnitLessonStep) => void;
  onUpdateExerciseProgress?: (exerciseId: string, pickedIndices: number[]) => void;
  onGradeCard?: (
    lexemeId: string,
    grade: 1 | 2 | 3 | 4,
    latencyMs: number,
    targetCharCount: number,
    wrongUserInput?: string,
  ) => void;
  onCompleteUnit: (unitId: string, nextUnitId?: string) => void;
  onToggleZeroTranslation?: () => void;
  onOpenGrammarModule: (moduleId: string) => void;
  onOpenRootInTree: (rootId: string) => void;
  onInspectLexeme: (lexemeId: string) => void;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [localStep, setLocalStep] = useState<UnitLessonStep>(activeStep ?? "step1");
  const [localProgress, setLocalProgress] = useState<Record<string, number[]>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const normalizedActiveId = normalizeCourseUnitId(activeUnitId);
  const prevUnitIdRef = React.useRef(normalizedActiveId);

  const step = activeStep ?? localStep;
  const progressMap = exerciseProgress ?? localProgress;

  function setStep(nextStep: UnitLessonStep): void {
    setLocalStep(nextStep);
    onChangeStep?.(nextStep);
  }

  function updateProgress(exerciseId: string, nextIndices: number[]): void {
    setLocalProgress((prev) => ({ ...prev, [exerciseId]: nextIndices }));
    onUpdateExerciseProgress?.(exerciseId, nextIndices);
  }

  useEffect(() => {
    if (prevUnitIdRef.current !== normalizedActiveId) {
      prevUnitIdRef.current = normalizedActiveId;
      if (activeStep === undefined) {
        setLocalStep("step1");
      }
      setRevealedHints({});
    }
  }, [activeStep, normalizedActiveId]);

  const completedSet = useMemo(
    () => new Set(completedUnitIds.map((id) => normalizeCourseUnitId(id))),
    [completedUnitIds],
  );
  const unit: CourseUnit | undefined = COURSE_UNIT_BY_ID.get(normalizedActiveId) ?? COURSE_UNITS[0];

  if (!unit) {
    return <div className="helle-stack-md" />;
  }

  const foundationUnits = COURSE_UNITS.filter((u) => u.track === "FOUNDATION_A1_A2");
  const a1A2DoneCount = foundationUnits.filter((u) => completedSet.has(u.id)).length;
  const grammarMod = GRAMMAR_MODULE_BY_ID.get(unit.grammarModuleId);
  const recommendedRoot = unit.recommendedRootId
    ? VERB_ROOT_BY_ID.get(unit.recommendedRootId)
    : undefined;
  const nextUnit = COURSE_UNITS.find((u) => u.unitNumber === unit.unitNumber + 1);

  const essentialCards = unit.essentialLexemeIds
    .map((id) => resolveUnitLexemeCard(id, locale, showDots))
    .filter((c): c is ResolvedEssentialCard => c !== null);

  const comprehensionDone = unit.comprehensionChecks.filter(
    (q) => progressMap[q.id]?.[0] === q.correctIndex,
  ).length;
  const assemblyDone = unit.assemblyExercises.filter((ex) =>
    isPersistedAssemblySolved(ex, progressMap[ex.id]),
  ).length;
  const recallDone = unit.recallExercises.filter((ex) => progressMap[ex.id]?.[0] === 1).length;
  const totalChallenges =
    unit.comprehensionChecks.length + unit.assemblyExercises.length + unit.recallExercises.length;
  const totalDone = comprehensionDone + assemblyDone + recallDone;

  function togglePeek(key: string): void {
    setRevealedHints((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="helle-stack-lg" data-testid="guided-course-workspace">
      {!sidebarOpen ? (
        <section className="helle-card helle-stack-sm" data-testid="collapsed-course-roadmap">
          <div className="helle-row-between-wrap">
            <strong>
              {unit.track === "FOUNDATION_A1_A2"
                ? translate(locale, "course.header.trackA1A2")
                : translate(locale, "course.header.trackB1B2")}
            </strong>
            <span className="helle-tag-chip">
              {translate(locale, "course.header.progress", {
                done: completedSet.size,
                total: COURSE_UNITS.length,
                a1Done: a1A2DoneCount,
              })}
            </span>
          </div>

          {COURSE_SPIRAL_STAGES.map((stage) => (
            <div key={stage} className="helle-stack-xs">
              <span className="helle-meta-caption">
                {translate(locale, `nav.section.stage.${stage}`)}
              </span>
              <div className="helle-unit-strip">
                {COURSE_UNITS.filter((u) => u.spiralStage === stage).map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isCurrent = u.id === unit.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      className="helle-unit-pill"
                      data-active={isCurrent}
                      data-done={isDone || undefined}
                      onClick={() => onSelectUnit(u.id)}
                    >
                      <span className="helle-unit-pill-num">
                        {isDone ? "✓ " : ""}U{u.unitNumber}
                      </span>
                      <span className="helle-unit-pill-title">{u.title[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      ) : null}

      <article className="helle-card helle-stack-md">
        <div className="helle-row-between-wrap">
          <div className="helle-row-wrap">
            <span className="helle-tag-chip">
              {translate(locale, "course.unit.badge", {
                num: unit.unitNumber,
                cefr: unit.cefr,
                mins: unit.estimatedMinutes,
              })}
            </span>
            <span className="helle-tag-chip">{unit.cornelsenRef}</span>
            {completedSet.has(unit.id) ? (
              <span className="helle-tag-ok">{translate(locale, "course.unit.completed")}</span>
            ) : null}
          </div>
          {onToggleZeroTranslation ? (
            <div className="helle-row-wrap">
              <span className="helle-meta-caption">
                {translate(locale, "course.zeroTrans.toggle")}
              </span>
              <MacSwitch
                checked={zeroTranslationMode}
                ariaLabel={translate(locale, "course.zeroTrans.toggle")}
                onChange={() => onToggleZeroTranslation()}
              />
            </div>
          ) : null}
        </div>

        <div className="helle-stack-xs">
          <h1 className="helle-section-title">
            U{unit.unitNumber} · {unit.title[locale]}
          </h1>
          <p className="helle-primary-meaning">{unit.goal[locale]}</p>
        </div>

        <MacSegmentedControl
          ariaLabel={unit.title[locale]}
          value={step}
          onChange={setStep}
          options={[
            { value: "step1", label: translate(locale, "course.step.1") },
            { value: "step2", label: translate(locale, "course.step.2") },
            { value: "step3", label: translate(locale, "course.step.3") },
            { value: "step4", label: translate(locale, "course.step.4") },
          ]}
        />

        {step === "step1" ? (
          <CourseStage1Discovery
            unit={unit}
            grammarMod={grammarMod}
            recommendedRoot={recommendedRoot}
            essentialCards={essentialCards}
            selectedLexemeId={selectedLexemeId}
            zeroTranslationMode={zeroTranslationMode}
            revealedHints={revealedHints}
            exerciseProgress={progressMap}
            locale={locale}
            onTogglePeek={togglePeek}
            onSelectComprehensionOption={(qId, optIdx, spokenDe) => {
              updateProgress(qId, [optIdx]);
              onPlayAudio(spokenDe);
            }}
            onOpenGrammarModule={onOpenGrammarModule}
            onOpenRootInTree={onOpenRootInTree}
            onInspectLexeme={onInspectLexeme}
            onPlayAudio={onPlayAudio}
            onNextStep={() => setStep("step2")}
          />
        ) : null}

        {step === "step2" ? (
          <CourseStage2Assembly
            unit={unit}
            exerciseProgress={progressMap}
            zeroTranslationMode={zeroTranslationMode}
            revealedHints={revealedHints}
            locale={locale}
            onTogglePeek={togglePeek}
            onUpdateExerciseBricks={updateProgress}
            onGradeCard={onGradeCard}
            onPlayAudio={onPlayAudio}
            onPrevStep={() => setStep("step1")}
            onNextStep={() => setStep("step3")}
          />
        ) : null}

        {step === "step3" ? (
          <CourseStage3Recall
            unit={unit}
            exerciseProgress={progressMap}
            locale={locale}
            onMarkRecallSolved={(recallId) => updateProgress(recallId, [1])}
            onGradeCard={onGradeCard}
            onPlayAudio={onPlayAudio}
            onPrevStep={() => setStep("step2")}
            onNextStep={() => setStep("step4")}
          />
        ) : null}

        {step === "step4" ? (
          <div className="helle-stack-md" data-testid="course-stage-4">
            <div className="helle-l1-bridge-box helle-stack-sm">
              <div className="helle-row-between-wrap">
                <strong>
                  {translate(locale, "course.masteryTitle", {
                    num: unit.unitNumber,
                    done: totalDone,
                    total: totalChallenges,
                  })}
                </strong>
                <span className="helle-tag-chip">{unit.cornelsenRef}</span>
              </div>

              <div className="helle-row-wrap">
                <button type="button" className="helle-pill-btn" onClick={() => setStep("step1")}>
                  {translate(locale, "course.masteryComprehension", {
                    done: comprehensionDone,
                    total: unit.comprehensionChecks.length,
                  })}
                </button>
                <button type="button" className="helle-pill-btn" onClick={() => setStep("step2")}>
                  {translate(locale, "course.masteryAssembly", {
                    done: assemblyDone,
                    total: unit.assemblyExercises.length,
                  })}
                </button>
                <button type="button" className="helle-pill-btn" onClick={() => setStep("step3")}>
                  {translate(locale, "course.masteryRecall", {
                    done: recallDone,
                    total: unit.recallExercises.length,
                  })}
                </button>
              </div>
            </div>

            <div className="helle-stack-sm" data-testid="unit-fsrs-anchor-grid">
              <strong>{translate(locale, "course.masteryFsrsTitle")}</strong>
              <div className="helle-grid-2">
                {essentialCards.map((card) => {
                  const fsrs = cards[card.id];
                  const isAnchored = fsrs !== undefined && fsrs.reps > 0;
                  return (
                    <div key={card.id} className="helle-inset-well helle-stack-xs">
                      <div className="helle-row-between">
                        <strong lang="de">{card.germanDisplay}</strong>
                        <AudioIconButton
                          germanText={card.spokenDe}
                          locale={locale}
                          onPlay={() => onPlayAudio(card.spokenDe)}
                        />
                      </div>
                      <span className="helle-meta-caption">{card.meaning}</span>
                      <div>
                        <span className={isAnchored ? "helle-tag-ok" : "helle-tag-chip"}>
                          {isAnchored
                            ? translate(locale, "course.masteryFsrsTracked", {
                                days: Math.max(0.1, Math.round(fsrs.stability * 10) / 10),
                                reps: fsrs.reps,
                              })
                            : translate(locale, "course.masteryFsrsNew")}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="helle-row-between-wrap">
              <button type="button" className="helle-pill-btn" onClick={() => setStep("step3")}>
                {translate(locale, "course.step.prev")}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                data-testid="complete-unit-cta"
                onClick={() => onCompleteUnit(unit.id, nextUnit?.id)}
              >
                <SfIcon name="checkmark.seal" size={15} />
                <span>
                  {nextUnit
                    ? translate(locale, "course.completeUnitCta", {
                        num: unit.unitNumber,
                        next: nextUnit.unitNumber,
                      })
                    : translate(locale, "course.completeFinalUnitCta", {
                        num: unit.unitNumber,
                      })}
                </span>
              </button>
            </div>
          </div>
        ) : null}
      </article>
    </div>
  );
}
