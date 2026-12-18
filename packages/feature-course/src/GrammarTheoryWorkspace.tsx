import React, { useState } from "react";
import {
  GRAMMAR_MODULE_BY_ID,
  GRAMMAR_THEORY_MODULES,
  type GrammarTheoryModule,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { SfIcon } from "@helle/ui";
import { ScobaInteractiveDiagram } from "./ScobaInteractiveDiagrams";
import { ChunkToSlotBuilder, GrammarReferenceTablesSection } from "./SlotAndTableWidgets";

export function GrammarTheoryWorkspace({
  activeModuleId,
  locale,
  onSelectModule,
  onPlayAudio,
}: {
  activeModuleId: string;
  locale: UiLocale;
  onSelectModule: (moduleId: string) => void;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [answers, setAnswers] = useState<Record<string, 0 | 1>>({});

  const activeModule: GrammarTheoryModule | undefined =
    GRAMMAR_MODULE_BY_ID.get(activeModuleId) ?? GRAMMAR_THEORY_MODULES[0];

  if (!activeModule) {
    return <div className="helle-stack-md" />;
  }

  const foundationModules = GRAMMAR_THEORY_MODULES.filter((m) => m.track === "FOUNDATION_A1_A2");
  const extensionModules = GRAMMAR_THEORY_MODULES.filter((m) => m.track === "EXTENSION_B1_C1");

  return (
    <div className="helle-stack-lg" data-testid="grammar-theory-workspace">
      <header className="helle-stack-xs">
        <h1 className="helle-section-title">{translate(locale, "grammar.title")}</h1>
        <p className="helle-secondary-text">{translate(locale, "grammar.subtitle")}</p>
      </header>

      {/* Chapter Picker */}
      <div className="helle-card helle-stack-sm">
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">
            {translate(locale, "grammar.track.foundation")}
          </span>
          <div className="helle-row-wrap">
            {foundationModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className="helle-pill-btn"
                data-primary={mod.id === activeModule.id ? "true" : undefined}
                onClick={() => onSelectModule(mod.id)}
              >
                <span>{mod.title[locale]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{translate(locale, "grammar.track.extension")}</span>
          <div className="helle-row-wrap">
            {extensionModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className="helle-pill-btn"
                data-primary={mod.id === activeModule.id ? "true" : undefined}
                onClick={() => onSelectModule(mod.id)}
              >
                <span>{mod.title[locale]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full Chapter Content */}
      <article className="helle-card helle-stack-md">
        <div className="helle-row-between-wrap">
          <span className="helle-tag-chip">{activeModule.scienceTag[locale]}</span>
          <span className="helle-tag-chip">
            {activeModule.cefr} · {activeModule.cornelsenRef}
          </span>
        </div>

        <div className="helle-stack-xs">
          <h2 className="helle-section-title">{activeModule.title[locale]}</h2>
          <p className="helle-primary-meaning">{activeModule.subtitle[locale]}</p>
        </div>

        {/* Native German Camera vs L1 Translation Habit */}
        <div className="helle-grid-2">
          <div className="helle-inset-well helle-stack-xs">
            <span className="helle-tag-warn">{translate(locale, "grammar.lens.l1Habit")}</span>
            <p className="helle-secondary-text">
              {activeModule.nativeLensComparison.l1Habit[locale]}
            </p>
          </div>
          <div className="helle-l1-bridge-box helle-stack-xs">
            <span className="helle-tag-chip">{translate(locale, "grammar.lens.germanEye")}</span>
            <p className="helle-secondary-text">
              {activeModule.nativeLensComparison.germanIntuition[locale]}
            </p>
          </div>
        </div>

        <div className="helle-l1-bridge-box helle-stack-xs">
          <span className="helle-meta-caption">{translate(locale, "grammar.whyL1Title")}</span>
          <p className="helle-secondary-text">{activeModule.whyItWorksL1[locale]}</p>
        </div>

        {/* 1. Interactive Visual Lens (SCOBA) */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{translate(locale, "grammar.scobaTitle")}</span>
          <ScobaInteractiveDiagram
            kind={activeModule.scobaKind}
            locale={locale}
            onPlayAudio={onPlayAudio}
          />
        </div>

        {/* 2. Generative Chunk-to-Slot Builder */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">
            {translate(locale, "grammar.slotBuilderTitle")}
          </span>
          <ChunkToSlotBuilder
            generator={activeModule.slotGenerator}
            locale={locale}
            onPlayAudio={onPlayAudio}
          />
        </div>

        {/* Core 4 Laws */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{translate(locale, "grammar.takeawaysTitle")}</span>
          <div className="helle-grid-2">
            {activeModule.keyTakeaways.map((tk, idx) => (
              <div
                key={`${activeModule.id}-tk-${idx}`}
                className="helle-inset-well helle-row-start"
              >
                <SfIcon name="checkmark.seal" size={15} />
                <span className="helle-secondary-text">{tk[locale]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Complete Reference Tables */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{translate(locale, "grammar.tablesTitle")}</span>
          <GrammarReferenceTablesSection
            tables={activeModule.referenceTables}
            locale={locale}
            onPlayAudio={onPlayAudio}
          />
        </div>

        {/* Real Exceptions vs Safe to Ignore Now */}
        <div className="helle-grid-2">
          <div className="helle-inset-well helle-stack-xs">
            <strong>{translate(locale, "grammar.exceptionsTitle")}</strong>
            {activeModule.realExceptions.map((ex, i) => (
              <p key={`${activeModule.id}-exc-${i}`} className="helle-secondary-text">
                • {ex[locale]}
              </p>
            ))}
          </div>
          <div className="helle-inset-well helle-stack-xs">
            <strong>{translate(locale, "grammar.ignoreTitle")}</strong>
            {activeModule.safeToIgnoreNow.map((ig, i) => (
              <p key={`${activeModule.id}-ign-${i}`} className="helle-secondary-text">
                • {ig[locale]}
              </p>
            ))}
          </div>
        </div>

        {/* 4. Instant Concept Micro-Checks */}
        <div className="helle-stack-sm">
          <span className="helle-meta-caption">{translate(locale, "grammar.checksTitle")}</span>
          <div className="helle-stack-sm">
            {activeModule.microChecks.map((chk) => {
              const picked = answers[chk.id] ?? null;
              return (
                <div key={chk.id} className="helle-inset-well helle-stack-sm">
                  <strong>{chk.prompt[locale]}</strong>
                  <div className="helle-secondary-text" lang="de">
                    {chk.sentenceBefore}
                    <strong>[ ... ]</strong>
                    {chk.sentenceAfter}
                  </div>
                  <div className="helle-grid-2">
                    {([0, 1] as const).map((optIdx) => {
                      const isCorrect = chk.correctOptionIndex === optIdx;
                      const isPicked = picked === optIdx;
                      const state =
                        picked === null
                          ? undefined
                          : isCorrect
                            ? "correct"
                            : isPicked
                              ? "wrong"
                              : undefined;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          className="helle-vp-option"
                          data-state={state}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [chk.id]: optIdx,
                            }))
                          }
                        >
                          {optIdx === 0 ? "A" : "B"}. <span lang="de">{chk.options[optIdx]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {picked !== null ? (
                    <div className="helle-secondary-text">{chk.explanation[locale]}</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
