import React, { useEffect, useMemo, useState } from "react";
import {
  ADJECTIVE_BY_ID,
  COURSE_UNIT_BY_ID,
  COURSE_UNITS,
  DERIVED_VERB_BY_ID,
  DIALOGUE_BY_ID,
  formatSyllableDisplay,
  FOUNDATION_BY_ID,
  GRAMMAR_MODULE_BY_ID,
  NOUN_BY_ID,
  VERB_ROOT_BY_ID,
  type CourseUnit,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, MacSegmentedControl, MacSwitch, SfIcon } from "@helle/ui";
import { ScobaInteractiveDiagram } from "./ScobaInteractiveDiagrams";
import { ChunkToSlotBuilder } from "./SlotAndTableWidgets";

export type UnitLessonStep = "step1" | "step2" | "step3" | "step4";

interface ResolvedEssentialCard {
  readonly id: string;
  readonly germanDisplay: string;
  readonly spokenDe: string;
  readonly phonetics: string;
  readonly meaning: string;
  readonly bridge: string;
  readonly exampleDe: string;
  readonly exampleTrans: string;
  readonly badge: string;
}

function resolveUnitLexemeCard(
  id: string,
  locale: UiLocale,
  showDots: boolean,
): ResolvedEssentialCard | null {
  const fnd = FOUNDATION_BY_ID.get(id);
  if (fnd) {
    return {
      id: fnd.id,
      germanDisplay: formatSyllableDisplay(fnd.german, showDots),
      spokenDe: fnd.exampleDe,
      phonetics: fnd.phonetics[locale],
      meaning: fnd.meaning[locale],
      bridge: fnd.l1Bridge[locale],
      exampleDe: fnd.exampleDe,
      exampleTrans: fnd.exampleTranslation[locale],
      badge: fnd.cefr,
    };
  }
  const verb = DERIVED_VERB_BY_ID.get(id);
  if (verb) {
    return {
      id: verb.id,
      germanDisplay: formatSyllableDisplay(verb.syllables, showDots),
      spokenDe: verb.verb,
      phonetics: verb.phonetics[locale],
      meaning: verb.natural[locale],
      bridge: verb.l1Bridge[locale],
      exampleDe: verb.clauses.hauptsatz.germanPlain,
      exampleTrans: verb.clauses.hauptsatz.natural[locale],
      badge: `${verb.cefr} · ${verb.separability === "SEPARABLE" ? "Trennbar" : locale === "fr" ? "Verbe" : "Verb"}`,
    };
  }
  const noun = NOUN_BY_ID.get(id);
  if (noun) {
    return {
      id: noun.id,
      germanDisplay: `${noun.article} ${formatSyllableDisplay(noun.syllables, showDots)}`,
      spokenDe: `${noun.article} ${noun.noun}`,
      phonetics: noun.plural,
      meaning: noun.meaning[locale],
      bridge: noun.l1Bridge?.[locale] ?? "",
      exampleDe: noun.berlinExample.de,
      exampleTrans: noun.berlinExample.translation[locale],
      badge: `${noun.cefr} · ${noun.article}`,
    };
  }
  const adj = ADJECTIVE_BY_ID.get(id);
  if (adj) {
    return {
      id: adj.id,
      germanDisplay: formatSyllableDisplay(adj.syllables, showDots),
      spokenDe: adj.lemma,
      phonetics: adj.cefr,
      meaning: adj.meaning[locale],
      bridge: adj.l1Bridge?.[locale] ?? "",
      exampleDe: adj.berlinExample.de,
      exampleTrans: adj.berlinExample.translation[locale],
      badge: adj.cefr,
    };
  }
  return null;
}

function deterministicBrickOrder(bricks: readonly string[], seed: string): string[] {
  const indexed = bricks.map((b, i) => {
    let hash = (i + 3) * 37;
    for (let c = 0; c < seed.length; c++) {
      hash = (hash * 31 + seed.charCodeAt(c) + b.charCodeAt(c % b.length)) % 8191;
    }
    return { b, hash };
  });
  const sorted = [...indexed].sort((a, b) => a.hash - b.hash).map((x) => x.b);
  if (sorted.join(" ") === bricks.join(" ") && sorted.length >= 2) {
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    if (first !== undefined && last !== undefined) {
      sorted[0] = last;
      sorted[sorted.length - 1] = first;
    }
  }
  return sorted;
}

export function CourseWorkspace({
  activeUnitId,
  activeStep,
  exerciseProgress,
  completedUnitIds,
  sidebarOpen = true,
  selectedLexemeId = null,
  showDots,
  zeroTranslationMode = true,
  locale,
  onSelectUnit,
  onChangeStep,
  onUpdateExerciseProgress,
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
  sidebarOpen?: boolean;
  selectedLexemeId?: string | null;
  showDots: boolean;
  zeroTranslationMode?: boolean;
  locale: UiLocale;
  onSelectUnit: (unitId: string) => void;
  onChangeStep?: (step: UnitLessonStep) => void;
  onUpdateExerciseProgress?: (exerciseId: string, pickedIndices: number[]) => void;
  onCompleteUnit: (unitId: string, nextUnitId?: string) => void;
  onToggleZeroTranslation?: () => void;
  onOpenGrammarModule: (moduleId: string) => void;
  onOpenRootInTree: (rootId: string) => void;
  onInspectLexeme: (lexemeId: string) => void;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [localStep, setLocalStep] = useState<UnitLessonStep>(activeStep ?? "step1");
  const [speechMode, setSpeechMode] = useState<"clear" | "street">("clear");
  const [localPickedBricksByEx, setLocalPickedBricksByEx] = useState<Record<string, number[]>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const prevUnitIdRef = React.useRef(activeUnitId);

  const step = activeStep ?? localStep;
  const pickedBricksByEx = exerciseProgress ?? localPickedBricksByEx;

  function setStep(nextStep: UnitLessonStep): void {
    setLocalStep(nextStep);
    onChangeStep?.(nextStep);
  }

  function updateExerciseBricks(exerciseId: string, nextIndices: number[]): void {
    setLocalPickedBricksByEx((prev) => ({ ...prev, [exerciseId]: nextIndices }));
    onUpdateExerciseProgress?.(exerciseId, nextIndices);
  }

  useEffect(() => {
    if (prevUnitIdRef.current !== activeUnitId) {
      prevUnitIdRef.current = activeUnitId;
      if (activeStep === undefined) {
        setLocalStep("step1");
      }
      setRevealedHints({});
    }
  }, [activeStep, activeUnitId]);

  const completedSet = useMemo(() => new Set(completedUnitIds), [completedUnitIds]);
  const unit: CourseUnit | undefined = COURSE_UNIT_BY_ID.get(activeUnitId) ?? COURSE_UNITS[0];

  if (!unit) {
    return <div className="helle-stack-md" />;
  }

  const foundationUnits = COURSE_UNITS.filter((u) => u.track === "FOUNDATION_A1_A2");
  const extensionUnits = COURSE_UNITS.filter((u) => u.track === "EXTENSION_B1_B2");
  const a1DoneCount = foundationUnits.filter((u) => completedSet.has(u.id)).length;
  const grammarMod = GRAMMAR_MODULE_BY_ID.get(unit.grammarModuleId);
  const dialogue = DIALOGUE_BY_ID.get(unit.dialogueId);
  const recommendedRoot = unit.recommendedRootId
    ? VERB_ROOT_BY_ID.get(unit.recommendedRootId)
    : undefined;
  const nextUnit = COURSE_UNITS.find((u) => u.unitNumber === unit.unitNumber + 1);

  const essentialCards = unit.essentialLexemeIds
    .map((id) => resolveUnitLexemeCard(id, locale, showDots))
    .filter((c): c is ResolvedEssentialCard => c !== null);

  const solvedExercisesCount = unit.practiceExercises.filter((ex) => {
    const shuffled = deterministicBrickOrder(ex.scrambledBricks, ex.id);
    const indices = pickedBricksByEx[ex.id] ?? [];
    const built = indices.map((idx) => shuffled[idx] ?? "").join(" ");
    return built === ex.targetGerman;
  }).length;

  function togglePeek(key: string): void {
    setRevealedHints((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="helle-stack-lg" data-testid="guided-course-workspace">
      {/* Compact Unit Strip Only When Left Sidebar Is Collapsed */}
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
                a1Done: a1DoneCount,
              })}
            </span>
          </div>

          <div className="helle-stack-xs">
            <span className="helle-meta-caption">
              {translate(locale, "nav.section.courseA1A2")}
            </span>
            <div className="helle-unit-strip">
              {foundationUnits.map((u) => {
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

          <div className="helle-stack-xs">
            <span className="helle-meta-caption">
              {translate(locale, "nav.section.courseB1B2")}
            </span>
            <div className="helle-unit-strip">
              {extensionUnits.map((u) => {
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
        </section>
      ) : null}

      {/* Active Unit Workspace */}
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

        {/* STEP 1: NATIVE GERMAN LENS & CHUNK-TO-SLOT GENERATOR */}
        {step === "step1" && grammarMod ? (
          <div className="helle-stack-md">
            <div className="helle-grid-2">
              <div className="helle-inset-well helle-stack-xs">
                <span className="helle-tag-warn">{translate(locale, "grammar.lens.l1Habit")}</span>
                <p className="helle-secondary-text">
                  {grammarMod.nativeLensComparison.l1Habit[locale]}
                </p>
              </div>
              <div className="helle-l1-bridge-box helle-stack-xs">
                <span className="helle-tag-chip">
                  {translate(locale, "grammar.lens.germanEye")}
                </span>
                <p className="helle-secondary-text">
                  {grammarMod.nativeLensComparison.germanIntuition[locale]}
                </p>
              </div>
            </div>

            <ScobaInteractiveDiagram
              kind={grammarMod.scobaKind}
              locale={locale}
              onPlayAudio={onPlayAudio}
            />

            <ChunkToSlotBuilder
              generator={grammarMod.slotGenerator}
              locale={locale}
              onPlayAudio={onPlayAudio}
            />

            <div className="helle-row-between-wrap">
              <button
                type="button"
                className="helle-pill-btn"
                onClick={() => onOpenGrammarModule(grammarMod.id)}
              >
                <SfIcon name="book.closed" size={14} />
                <span>{translate(locale, "course.openFullGrammar")}</span>
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={() => setStep("step2")}
              >
                <span>{translate(locale, "course.step.next")}</span>
                <SfIcon name="arrow.right" size={13} />
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 2: DIRECT GERMAN BRICKS & SOUND */}
        {step === "step2" ? (
          <div className="helle-stack-md">
            <span className="helle-meta-caption">
              {translate(locale, "course.essentialTitle", { num: unit.unitNumber })}
            </span>

            <div className="helle-grid-2">
              {essentialCards.map((card) => (
                <div
                  key={card.id}
                  className="helle-inset-well helle-stack-xs helle-clickable-card"
                  data-selected={card.id === selectedLexemeId || undefined}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      onInspectLexeme(card.id);
                      onPlayAudio(card.spokenDe);
                    }
                  }}
                  onClick={() => {
                    onInspectLexeme(card.id);
                    onPlayAudio(card.spokenDe);
                  }}
                >
                  <div className="helle-row-between">
                    <strong className="helle-primary-meaning" lang="de">
                      {card.germanDisplay}
                    </strong>
                    <span className="helle-tag-chip">{card.badge}</span>
                  </div>
                  <div className="helle-secondary-text" lang="de">
                    <strong>{card.exampleDe}</strong>{" "}
                    <span className="helle-meta-caption">({card.phonetics})</span>
                  </div>
                  <div>
                    <span className="helle-meta-caption">{card.meaning}</span>
                  </div>
                  {card.bridge ? <p className="helle-secondary-text">{card.bridge}</p> : null}
                </div>
              ))}
            </div>

            <div className="helle-row-between-wrap">
              {recommendedRoot ? (
                <button
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => onOpenRootInTree(recommendedRoot.id)}
                >
                  <SfIcon name="point.3.connected.trianglepath" size={14} />
                  <span>
                    {translate(locale, "course.openRootTree", { root: recommendedRoot.root })}
                  </span>
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={() => setStep("step3")}
              >
                <span>{translate(locale, "course.step.next")}</span>
                <SfIcon name="arrow.right" size={13} />
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 3: BERLIN IMMERSION DIALOGUE (TRANSLATION COLLAPSED IN ZERO-TRANSLATION MODE) */}
        {step === "step3" && dialogue ? (
          <div className="helle-stack-md">
            <div className="helle-row-between-wrap">
              <div className="helle-stack-xs">
                <strong>
                  {dialogue.title[locale]} · {dialogue.district}
                </strong>
                <span className="helle-meta-caption">
                  {translate(locale, "course.dialogueTitle")}
                </span>
              </div>
              <MacSegmentedControl
                ariaLabel={dialogue.title[locale]}
                value={speechMode}
                onChange={setSpeechMode}
                options={[
                  { value: "clear", label: translate(locale, "berlin.speechMode.clear") },
                  { value: "street", label: translate(locale, "berlin.speechMode.street") },
                ]}
              />
            </div>

            <div className="helle-stack-sm">
              {dialogue.lines.map((line, idx) => {
                const spokenDe = speechMode === "clear" ? line.clearDe : line.streetDe;
                const localizedTrans =
                  speechMode === "street" && line.streetTranslation
                    ? line.streetTranslation[locale]
                    : line.translation[locale];
                const peekKey = `${dialogue.id}-line-${idx}`;
                const showMeaning = !zeroTranslationMode || Boolean(revealedHints[peekKey]);

                return (
                  <div key={peekKey} className="helle-inset-well helle-stack-xs">
                    <div className="helle-row-between">
                      <span className="helle-meta-caption">{line.speaker}</span>
                      <div className="helle-row-wrap">
                        {zeroTranslationMode ? (
                          <button
                            type="button"
                            className="helle-pill-btn"
                            onClick={() => togglePeek(peekKey)}
                          >
                            {showMeaning
                              ? translate(locale, "course.zeroTrans.hide")
                              : translate(locale, "course.zeroTrans.peek")}
                          </button>
                        ) : null}
                        <AudioIconButton
                          germanText={spokenDe}
                          locale={locale}
                          onPlay={() => onPlayAudio(spokenDe)}
                        />
                      </div>
                    </div>
                    <div className="helle-primary-meaning" lang="de">
                      {spokenDe}
                    </div>
                    {showMeaning ? (
                      <div className="helle-secondary-text">{localizedTrans}</div>
                    ) : null}
                    {speechMode === "street" && line.streetNote ? (
                      <div className="helle-meta-caption">
                        {translate(locale, "berlin.streetNotePrefix", {
                          note: line.streetNote[locale],
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="helle-row-between-wrap">
              <button type="button" className="helle-pill-btn" onClick={() => setStep("step2")}>
                {translate(locale, "course.step.prev")}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={() => setStep("step4")}
              >
                <span>{translate(locale, "course.step.next")}</span>
                <SfIcon name="arrow.right" size={13} />
              </button>
            </div>
          </div>
        ) : null}

        {/* STEP 4: ZERO-TRANSLATION SCENE PRACTICE & COMPLETION */}
        {step === "step4" ? (
          <div className="helle-stack-md">
            <div className="helle-row-between-wrap">
              <strong>
                {translate(locale, "course.practiceTitle", {
                  num: unit.unitNumber,
                  done: solvedExercisesCount,
                  total: unit.practiceExercises.length,
                })}
              </strong>
              <span className="helle-meta-caption">{unit.unitCoachTip[locale]}</span>
            </div>

            <div className="helle-stack-sm">
              {unit.practiceExercises.map((ex) => {
                const shuffled = deterministicBrickOrder(ex.scrambledBricks, ex.id);
                const picked = pickedBricksByEx[ex.id] ?? [];
                const assembled = picked.map((idx) => shuffled[idx] ?? "").join(" ");
                const isSolved = assembled === ex.targetGerman;
                const isFullWrong =
                  picked.length === shuffled.length && assembled !== ex.targetGerman;
                const showL1Hint = !zeroTranslationMode || Boolean(revealedHints[ex.id]);

                return (
                  <div key={ex.id} className="helle-inset-well helle-stack-sm">
                    {/* Direct German Context Stimulus + Optional Meaning Hint */}
                    <div className="helle-row-between-wrap">
                      <strong lang="de">{ex.germanContextPrompt}</strong>
                      <div className="helle-row-wrap">
                        {zeroTranslationMode ? (
                          <button
                            type="button"
                            className="helle-pill-btn"
                            data-testid={`peek-meaning-${ex.id}`}
                            onClick={() => togglePeek(ex.id)}
                          >
                            {showL1Hint
                              ? translate(locale, "course.zeroTrans.hide")
                              : translate(locale, "course.zeroTrans.peek")}
                          </button>
                        ) : null}
                        <AudioIconButton
                          germanText={isSolved ? ex.targetGerman : ex.germanContextPrompt}
                          locale={locale}
                          onPlay={() =>
                            onPlayAudio(isSolved ? ex.targetGerman : ex.germanContextPrompt)
                          }
                        />
                      </div>
                    </div>

                    {/* Visual Non-Translation Concept Chips */}
                    <div className="helle-row-wrap" lang="de">
                      {ex.visualSceneCues.map((cue, cIdx) => (
                        <span key={`${ex.id}-cue-${cIdx}`} className="helle-tag-chip">
                          {cue}
                        </span>
                      ))}
                    </div>

                    {showL1Hint ? (
                      <div className="helle-secondary-text">{ex.promptTranslation[locale]}</div>
                    ) : null}

                    <span className="helle-meta-caption">
                      {translate(locale, "course.practiceInstruction")}
                    </span>

                    {/* Assembled Tray */}
                    <div
                      className="helle-brick-tray"
                      data-solved={isSolved || undefined}
                      data-wrong={isFullWrong || undefined}
                      lang="de"
                    >
                      {picked.length === 0 ? (
                        <span className="helle-meta-caption">...</span>
                      ) : (
                        picked.map((bIdx, pos) => (
                          <button
                            key={`${ex.id}-picked-${bIdx}-${pos}`}
                            type="button"
                            className="helle-pill-btn"
                            data-primary="true"
                            onClick={() =>
                              updateExerciseBricks(
                                ex.id,
                                picked.filter((_, i) => i !== pos),
                              )
                            }
                          >
                            {shuffled[bIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Available Scrambled Bricks */}
                    <div className="helle-row-wrap" lang="de">
                      {shuffled.map((brick, bIdx) => {
                        const used = picked.includes(bIdx);
                        return (
                          <button
                            key={`${ex.id}-src-${bIdx}`}
                            type="button"
                            className="helle-pill-btn"
                            disabled={used}
                            onClick={() => {
                              const next = [...picked, bIdx];
                              updateExerciseBricks(ex.id, next);
                              const candidate = next.map((i) => shuffled[i] ?? "").join(" ");
                              if (candidate === ex.targetGerman) {
                                onPlayAudio(ex.targetGerman);
                              }
                            }}
                          >
                            {brick}
                          </button>
                        );
                      })}
                      {picked.length > 0 ? (
                        <button
                          type="button"
                          className="helle-pill-btn"
                          onClick={() => updateExerciseBricks(ex.id, [])}
                        >
                          <SfIcon name="arrow.counterclockwise" size={12} />
                          <span>{translate(locale, "practice.bricks.clear")}</span>
                        </button>
                      ) : null}
                    </div>

                    {isSolved ? (
                      <div className="helle-tag-ok">
                        {translate(locale, "course.practiceSolved")}
                      </div>
                    ) : (
                      <div className="helle-meta-caption">{ex.coachingHint[locale]}</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="helle-row-between-wrap">
              <button type="button" className="helle-pill-btn" onClick={() => setStep("step3")}>
                {translate(locale, "course.step.prev")}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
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
