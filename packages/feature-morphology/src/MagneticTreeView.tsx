import React from "react";
import {
  DEFAULT_CORPUS_SELECTION,
  formatPresentDuForm,
  formatSyllableDisplay,
  PREFIX_BY_ID,
  type DerivedVerb,
  type VerbRoot,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, MagneticVerbBrick, SfIcon } from "@helle/ui";

export type TreeZoomStep = 90 | 100 | 115;

export function MagneticTreeView({
  activeRoot,
  selectedVerbId,
  showDots,
  showVowelLength,
  zoomStep,
  locale,
  onChangeZoom,
  onSelectRoot,
  onSelectVerb,
  onPlayAudio,
}: {
  activeRoot: VerbRoot;
  selectedVerbId: string | null;
  showDots: boolean;
  showVowelLength: boolean;
  zoomStep: TreeZoomStep;
  locale: UiLocale;
  onChangeZoom: (next: TreeZoomStep) => void;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const sepVerbs = activeRoot.derivatives.filter((d) => d.separability === "SEPARABLE");
  const dualVerbs = activeRoot.derivatives.filter((d) => d.separability === "DUAL_STRESS");
  const insepVerbs = activeRoot.derivatives.filter((d) => d.separability === "INSEPARABLE");

  const zoomClass =
    zoomStep === 90
      ? "helle-tree-zoom-90"
      : zoomStep === 115
        ? "helle-tree-zoom-115"
        : "helle-tree-zoom-100";

  const vowelI18nKey =
    activeRoot.vowelLengthHint === "LONG"
      ? "tree.vowel.LONG"
      : activeRoot.vowelLengthHint === "DIPHTHONG"
        ? "tree.vowel.DIPHTHONG"
        : "tree.vowel.SHORT";

  return (
    <div className="helle-stack-md">
      <div className="helle-row-between">
        <div className="helle-stack-xs">
          <span className="helle-secondary-text">{activeRoot.l1Bridge[locale]}</span>
          <span className="helle-meta-caption">{activeRoot.spokenExplanation[locale]}</span>
        </div>
        <div
          className="helle-mac-segmented"
          role="group"
          aria-label={translate(locale, "tree.zoom.aria")}
        >
          <button
            type="button"
            className="helle-mac-seg-item"
            aria-label={translate(locale, "tree.zoom.out")}
            aria-pressed={zoomStep === 90}
            onClick={() => onChangeZoom(90)}
          >
            <SfIcon name="minus.magnifyingglass" size={13} />
          </button>
          <button
            type="button"
            className="helle-mac-seg-item"
            aria-pressed={zoomStep === 100}
            onClick={() => onChangeZoom(100)}
          >
            {translate(locale, "tree.zoom.reset", { percent: zoomStep })}
          </button>
          <button
            type="button"
            className="helle-mac-seg-item"
            aria-label={translate(locale, "tree.zoom.in")}
            aria-pressed={zoomStep === 115}
            onClick={() => onChangeZoom(115)}
          >
            <SfIcon name="plus.magnifyingglass" size={13} />
          </button>
        </div>
      </div>

      <div className={`helle-tree-grid ${zoomClass}`}>
        {/* Pinned Left Root Stem Anchor (Zero physics, zero floating movement) */}
        <div className="helle-root-anchor-card" data-testid="pinned-root-anchor">
          <div className="helle-row-between">
            <span className="helle-meta-caption">{translate(locale, "tree.root.anchor")}</span>
            <span className="helle-meta-caption">
              {activeRoot.cefr} · #{activeRoot.frequencyRank}
            </span>
          </div>

          <div className="helle-german-root-hero" lang="de">
            {formatSyllableDisplay(activeRoot.syllables, {
              showDots,
              showVowelLength,
              syllablesWithLength: activeRoot.syllablesWithLength,
            })}
          </div>

          <div className="helle-primary-meaning">{activeRoot.natural[locale]}</div>
          <div className="helle-secondary-text">{activeRoot.literal[locale]}</div>
          <div className="helle-meta-caption">{translate(locale, vowelI18nKey)}</div>

          <div className="helle-root-stem-box" lang="de">
            <span>du {formatPresentDuForm(activeRoot.presentDuStem)}</span>
            <span>
              {activeRoot.praeteritumIch} · {activeRoot.auxiliary} {activeRoot.partizipII}
            </span>
          </div>

          <div className="helle-row-between">
            <span className="helle-meta-caption">{activeRoot.phonetics[locale]}</span>
            <AudioIconButton
              germanText={activeRoot.root}
              locale={locale}
              label={translate(locale, "inspector.listen")}
              onPlay={() => onPlayAudio(activeRoot.root, activeRoot.syllables)}
            />
          </div>
        </div>

        {/* Visual SVG Magnetic Stem Spine branching from Root Anchor to the 3 Grammatical Rails */}
        <div className="helle-stem-spine-col" aria-hidden="true">
          <svg className="helle-stem-spine-svg" viewBox="0 0 44 360" fill="none">
            <circle cx="4" cy="60" r="4" fill="var(--morph-root)" />
            <path
              d="M 4 60 C 24 60, 20 26, 42 26"
              stroke="var(--morph-sep-prefix)"
              strokeWidth="2"
            />
            <circle cx="41" cy="26" r="3" fill="var(--morph-sep-prefix)" />
            <path d="M 4 60 C 24 60, 20 180, 42 180" stroke="var(--morph-dual)" strokeWidth="2" />
            <circle cx="41" cy="180" r="3" fill="var(--morph-dual)" />
            <path d="M 4 60 C 24 60, 20 326, 42 326" stroke="var(--morph-insep)" strokeWidth="2" />
            <circle cx="41" cy="326" r="3" fill="var(--morph-insep)" />
          </svg>
        </div>

        {/* 3 Fixed Horizontal Grammatical Rails (macOS Inset Grouped Lists) */}
        <div className="helle-rails-column">
          <VerbSeparabilityRail
            testId="tree-rail-separable"
            headerClass="helle-rail-header-sep"
            title={`${translate(locale, "tree.rail.separable")} (${sepVerbs.length})`}
            emptyText={translate(locale, "tree.rail.empty.separable")}
            verbs={sepVerbs}
            selectedVerbId={selectedVerbId}
            showDots={showDots}
            showVowelLength={showVowelLength}
            locale={locale}
            onSelectVerb={onSelectVerb}
            onPlayAudio={onPlayAudio}
          />

          <VerbSeparabilityRail
            testId="tree-rail-dual"
            headerClass="helle-rail-header-dual"
            title={`${translate(locale, "tree.rail.dual")} (${dualVerbs.length})`}
            emptyText={translate(locale, "tree.rail.empty.dual")}
            headerAction={
              dualVerbs.length === 0 ? (
                <button
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => {
                    onSelectRoot(DEFAULT_CORPUS_SELECTION.DUAL_SAMPLE_ROOT_ID);
                    onSelectVerb(DEFAULT_CORPUS_SELECTION.DUAL_SAMPLE_VERB_ID);
                  }}
                >
                  {translate(locale, "tree.rail.dualJumpCta")}
                </button>
              ) : undefined
            }
            verbs={dualVerbs}
            selectedVerbId={selectedVerbId}
            showDots={showDots}
            showVowelLength={showVowelLength}
            locale={locale}
            onSelectVerb={onSelectVerb}
            onPlayAudio={onPlayAudio}
          />

          <VerbSeparabilityRail
            testId="tree-rail-inseparable"
            headerClass="helle-rail-header-insep"
            title={`${translate(locale, "tree.rail.inseparable")} (${insepVerbs.length})`}
            emptyText={translate(locale, "tree.rail.empty.inseparable")}
            verbs={insepVerbs}
            selectedVerbId={selectedVerbId}
            showDots={showDots}
            showVowelLength={showVowelLength}
            locale={locale}
            onSelectVerb={onSelectVerb}
            onPlayAudio={onPlayAudio}
          />
        </div>
      </div>
    </div>
  );
}

function VerbSeparabilityRail({
  testId,
  headerClass,
  title,
  emptyText,
  headerAction,
  verbs,
  selectedVerbId,
  showDots,
  showVowelLength,
  locale,
  onSelectVerb,
  onPlayAudio,
}: {
  testId: string;
  headerClass: string;
  title: string;
  emptyText: string;
  headerAction?: React.ReactNode;
  verbs: readonly DerivedVerb[];
  selectedVerbId: string | null;
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  return (
    <section className="helle-rail-group" data-testid={testId}>
      <div className={`helle-rail-header ${headerClass}`}>
        <span>{title}</span>
        {headerAction}
      </div>

      {verbs.length === 0 ? (
        <div className="helle-rail-empty">{emptyText}</div>
      ) : (
        <div className="helle-rail-list">
          {verbs.map((v) => {
            const isSelected = selectedVerbId === v.id;
            return (
              <button
                key={v.id}
                type="button"
                className="helle-rail-row"
                data-selected={isSelected}
                aria-label={`${v.verb}: ${v.natural[locale]}`}
                onClick={() => {
                  onSelectVerb(v.id);
                  onPlayAudio(v.verb, v.syllables);
                }}
              >
                <div className="helle-rail-row-main">
                  <MagneticVerbBrick
                    verb={v}
                    prefixSvgPath={PREFIX_BY_ID.get(v.prefixId)?.svgPath}
                    showDots={showDots}
                    showVowelLength={showVowelLength}
                    locale={locale}
                    selected={isSelected}
                    interactive={false}
                  />
                  <div className="helle-rail-row-gloss">
                    <strong>{v.natural[locale]}</strong>
                    <span className="helle-secondary-text">
                      {v.stressVariantNote ? v.stressVariantNote[locale] : v.literal[locale]}
                    </span>
                  </div>
                </div>

                <div className="helle-row-wrap">
                  {v.falseFriendAlert?.[locale] ? (
                    <span className="helle-tag-warn">
                      {translate(locale, "inspector.falseFriend")}
                    </span>
                  ) : null}
                  <span className="helle-tag-chip">
                    {v.auxiliary} · {v.valency} · {v.cefr}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
