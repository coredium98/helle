import React from "react";
import type { CourseUnit, GrammarTheoryModule, VerbRoot } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, SfIcon } from "@helle/ui";
import type { ResolvedEssentialCard } from "./course-helpers";

export function CourseStage1Discovery({
  unit,
  grammarMod,
  recommendedRoot,
  essentialCards,
  selectedLexemeId,
  zeroTranslationMode,
  revealedHints,
  exerciseProgress,
  locale,
  onTogglePeek,
  onSelectComprehensionOption,
  onOpenGrammarModule,
  onOpenRootInTree,
  onInspectLexeme,
  onPlayAudio,
  onNextStep,
}: {
  unit: CourseUnit;
  grammarMod: GrammarTheoryModule | undefined;
  recommendedRoot: VerbRoot | undefined;
  essentialCards: readonly ResolvedEssentialCard[];
  selectedLexemeId: string | null;
  zeroTranslationMode: boolean;
  revealedHints: Readonly<Record<string, boolean>>;
  exerciseProgress: Readonly<Record<string, readonly number[]>>;
  locale: UiLocale;
  onTogglePeek: (key: string) => void;
  onSelectComprehensionOption: (questionId: string, optionIndex: number, spokenDe: string) => void;
  onOpenGrammarModule: (moduleId: string) => void;
  onOpenRootInTree: (rootId: string) => void;
  onInspectLexeme: (lexemeId: string) => void;
  onPlayAudio: (germanText: string) => void;
  onNextStep: () => void;
}): React.ReactElement {
  const solvedChecks = unit.comprehensionChecks.filter(
    (q) => exerciseProgress[q.id]?.[0] === q.correctIndex,
  ).length;

  const recycledLabel =
    unit.recycledUnitNumbers.length === 0
      ? translate(locale, "course.unit.spiralStart")
      : translate(locale, "course.unit.spiralBadge", {
          ratio: unit.recycledRatioPercent,
          units: unit.recycledUnitNumbers.map((n) => `U${n}`).join(", "),
        });

  return (
    <div className="helle-stack-md" data-testid="course-stage-1">
      {/* 1. Single Focus Rule & Cornelsen Chapter Anchor */}
      <div className="helle-l1-bridge-box helle-stack-xs" data-testid="unit-one-rule-card">
        <div className="helle-row-between-wrap">
          <strong>{translate(locale, "course.oneRuleTitle", { num: unit.unitNumber })}</strong>
          <div className="helle-row-wrap">
            <span className="helle-tag-chip">{unit.cornelsenRef}</span>
            <span className="helle-tag-chip">{recycledLabel}</span>
          </div>
        </div>
        <p className="helle-primary-meaning">{unit.oneRuleSummary[locale]}</p>
        <p className="helle-meta-caption">{unit.unitCoachTip[locale]}</p>
        <div className="helle-row-wrap">
          {grammarMod ? (
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => onOpenGrammarModule(grammarMod.id)}
            >
              <SfIcon name="book.closed" size={13} />
              <span>{translate(locale, "course.openFullGrammar")}</span>
            </button>
          ) : null}
          {recommendedRoot ? (
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => onOpenRootInTree(recommendedRoot.id)}
            >
              <SfIcon name="point.3.connected.trianglepath" size={13} />
              <span>
                {translate(locale, "course.openRootTree", { root: recommendedRoot.root })}
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {/* 2. 5-7 High-Frequency New Bricks */}
      <div className="helle-stack-sm">
        <span className="helle-meta-caption">
          {translate(locale, "course.essentialTitle", {
            count: essentialCards.length,
            num: unit.unitNumber,
          })}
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
              <span className="helle-meta-caption">{card.meaning}</span>
              {card.bridge ? <p className="helle-secondary-text">{card.bridge}</p> : null}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Controlled i+1 Spiral Mini-Dialogue */}
      <div className="helle-stack-sm" data-testid="unit-spiral-dialogue">
        <div className="helle-row-between-wrap">
          <strong>
            {unit.unitDialogue.title[locale]} · {unit.unitDialogue.location}
          </strong>
          <span className="helle-meta-caption">{translate(locale, "course.dialogueTitle")}</span>
        </div>

        {unit.unitDialogue.lines.map((line, idx) => {
          const peekKey = `${unit.id}-dlg-${idx}`;
          const showMeaning = !zeroTranslationMode || Boolean(revealedHints[peekKey]);
          return (
            <div key={peekKey} className="helle-dialogue-line">
              <div className="helle-row-between">
                <span className="helle-meta-caption">{line.speaker}</span>
                <div className="helle-row-wrap">
                  {zeroTranslationMode ? (
                    <button
                      type="button"
                      className="helle-pill-btn"
                      onClick={() => onTogglePeek(peekKey)}
                    >
                      {showMeaning
                        ? translate(locale, "course.zeroTrans.hide")
                        : translate(locale, "course.zeroTrans.peek")}
                    </button>
                  ) : null}
                  <AudioIconButton
                    germanText={line.german}
                    locale={locale}
                    onPlay={() => onPlayAudio(line.german)}
                  />
                </div>
              </div>
              <div className="helle-primary-meaning" lang="de">
                {line.german}
              </div>
              {showMeaning ? (
                <div className="helle-secondary-text">{line.translation[locale]}</div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* 4. Two Active Dialogue Comprehension Questions */}
      <div className="helle-stack-sm" data-testid="unit-comprehension-section">
        <strong>
          {translate(locale, "course.comprehensionTitle", {
            done: solvedChecks,
            total: unit.comprehensionChecks.length,
          })}
        </strong>

        {unit.comprehensionChecks.map((q) => {
          const selectedOpt = exerciseProgress[q.id]?.[0];
          const isAnswered = selectedOpt !== undefined;
          const isCorrect = selectedOpt === q.correctIndex;
          const peekKey = `cmp-peek-${q.id}`;
          const showQMeaning = !zeroTranslationMode || Boolean(revealedHints[peekKey]);

          return (
            <div key={q.id} className="helle-inset-well helle-stack-sm">
              <div className="helle-row-between-wrap">
                <strong lang="de">{q.questionDe}</strong>
                <div className="helle-row-wrap">
                  {zeroTranslationMode ? (
                    <button
                      type="button"
                      className="helle-pill-btn"
                      onClick={() => onTogglePeek(peekKey)}
                    >
                      {showQMeaning
                        ? translate(locale, "course.zeroTrans.hide")
                        : translate(locale, "course.zeroTrans.peek")}
                    </button>
                  ) : null}
                  <AudioIconButton
                    germanText={q.questionDe}
                    locale={locale}
                    onPlay={() => onPlayAudio(q.questionDe)}
                  />
                </div>
              </div>

              {showQMeaning ? (
                <div className="helle-secondary-text">{q.questionTranslation[locale]}</div>
              ) : null}

              <div className="helle-stack-xs" lang="de">
                {q.optionsDe.map((optText, optIdx) => {
                  const stateAttr =
                    selectedOpt === optIdx
                      ? optIdx === q.correctIndex
                        ? "correct"
                        : "wrong"
                      : undefined;
                  return (
                    <button
                      key={`${q.id}-opt-${optIdx}`}
                      type="button"
                      className="helle-vp-option"
                      data-state={stateAttr}
                      data-testid={`comprehension-opt-${q.id}-${optIdx}`}
                      onClick={() => onSelectComprehensionOption(q.id, optIdx, optText)}
                    >
                      {optText}
                    </button>
                  );
                })}
              </div>

              {isAnswered ? (
                <div className={isCorrect ? "helle-tag-ok" : "helle-tag-warn"}>
                  {translate(
                    locale,
                    isCorrect ? "course.comprehensionCorrect" : "course.comprehensionWrong",
                    { explanation: q.explanation[locale] },
                  )}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="helle-row-between-wrap">
        <span />
        <button
          type="button"
          className="helle-pill-btn"
          data-primary="true"
          data-testid="course-next-to-step2"
          onClick={onNextStep}
        >
          <span>{translate(locale, "course.step.next")}</span>
          <SfIcon name="arrow.right" size={13} />
        </button>
      </div>
    </div>
  );
}
