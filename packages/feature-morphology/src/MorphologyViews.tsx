import React, { useMemo } from "react";
import { VERB_ROOT_BY_ID, VERB_ROOTS, type CefrLevel, type VerbRoot } from "@helle/corpus";
import { MORPHOLOGY_VIEWS, type MorphologyViewId, type UiLocale } from "@helle/i18n";
import type { BerlinCoverageSnapshot } from "@helle/learning-engine";
import { MagneticTreeView, type TreeZoomStep } from "./MagneticTreeView";
import { CasesSpaceView, NounsKompositaView } from "./NounsAndCasesViews";
import { RootChipBar } from "./RootChipBar";
import { PrefixMatrixView, SpatialCompassView } from "./SpatialCompassAndMatrixViews";

export { MorphologyInspector } from "./MorphologyInspector";
export type { TreeZoomStep } from "./MagneticTreeView";

export function MorphologyWorkspace({
  activeView,
  activeCategoryId,
  activeCefr,
  activeCornelsenTopicId,
  selectedRootId,
  selectedVerbId,
  selectedNounId,
  selectedAdjectiveId = null,
  locale,
  showDots,
  showVowelLength = false,
  zoomStep = 100,
  coverage,
  onChangeZoom,
  onSelectRoot,
  onSelectVerb,
  onSelectNoun,
  onSelectAdjective,
  onPlayAudio,
}: {
  activeView: MorphologyViewId;
  activeCategoryId: string | "ALL";
  activeCefr: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  selectedRootId: string;
  selectedVerbId: string | null;
  selectedNounId: string | null;
  selectedAdjectiveId?: string | null;
  locale: UiLocale;
  showDots: boolean;
  showVowelLength?: boolean;
  zoomStep?: TreeZoomStep;
  coverage: BerlinCoverageSnapshot;
  onChangeZoom?: (next: TreeZoomStep) => void;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onSelectNoun: (nounId: string) => void;
  onSelectAdjective?: (adjId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const filteredRoots = useMemo(() => {
    const matches = VERB_ROOTS.filter((r) => {
      if (activeCategoryId !== "ALL" && r.categoryId !== activeCategoryId) return false;
      if (
        activeCefr !== "ALL" &&
        r.cefr !== activeCefr &&
        !r.derivatives.some((d) => d.cefr === activeCefr)
      ) {
        return false;
      }
      if (
        activeCornelsenTopicId !== "ALL" &&
        !r.derivatives.some((d) => d.cornelsenTopicId === activeCornelsenTopicId)
      ) {
        return false;
      }
      return true;
    });
    return matches.length > 0 ? matches : VERB_ROOTS;
  }, [activeCategoryId, activeCefr, activeCornelsenTopicId]);

  const resolvedRoot: VerbRoot | undefined =
    (filteredRoots.some((r) => r.id === selectedRootId)
      ? VERB_ROOT_BY_ID.get(selectedRootId)
      : undefined) ??
    filteredRoots[0] ??
    VERB_ROOTS[0];

  if (!resolvedRoot) {
    return <div className="helle-stack-md" />;
  }

  const activeRoot: VerbRoot = resolvedRoot;

  if (activeView === MORPHOLOGY_VIEWS.NOUNS) {
    return (
      <NounsKompositaView
        activeCefr={activeCefr}
        selectedNounId={selectedNounId}
        selectedAdjectiveId={selectedAdjectiveId}
        showDots={showDots}
        showVowelLength={showVowelLength}
        locale={locale}
        onSelectNoun={onSelectNoun}
        onSelectAdjective={(id) => onSelectAdjective?.(id)}
        onPlayAudio={onPlayAudio}
      />
    );
  }

  if (activeView === MORPHOLOGY_VIEWS.CASES) {
    return <CasesSpaceView showDots={showDots} locale={locale} onPlayAudio={onPlayAudio} />;
  }

  if (activeView === MORPHOLOGY_VIEWS.MATRIX) {
    return (
      <div className="helle-stack-md">
        <RootChipBar
          roots={filteredRoots}
          activeRootId={activeRoot.id}
          showDots={showDots}
          showVowelLength={showVowelLength}
          locale={locale}
          coverage={coverage}
          onSelectRoot={onSelectRoot}
        />
        <PrefixMatrixView
          activeRoot={activeRoot}
          selectedVerbId={selectedVerbId}
          roots={filteredRoots}
          showDots={showDots}
          showVowelLength={showVowelLength}
          locale={locale}
          onSelectRoot={onSelectRoot}
          onSelectVerb={onSelectVerb}
          onPlayAudio={onPlayAudio}
        />
      </div>
    );
  }

  if (activeView === MORPHOLOGY_VIEWS.COMPASS) {
    return (
      <div className="helle-stack-md">
        <RootChipBar
          roots={filteredRoots}
          activeRootId={activeRoot.id}
          showDots={showDots}
          showVowelLength={showVowelLength}
          locale={locale}
          coverage={coverage}
          onSelectRoot={onSelectRoot}
        />
        <SpatialCompassView
          activeRoot={activeRoot}
          selectedVerbId={selectedVerbId}
          showDots={showDots}
          showVowelLength={showVowelLength}
          locale={locale}
          onSelectVerb={onSelectVerb}
          onPlayAudio={onPlayAudio}
        />
      </div>
    );
  }

  return (
    <div className="helle-stack-md">
      <RootChipBar
        roots={filteredRoots}
        activeRootId={activeRoot.id}
        showDots={showDots}
        showVowelLength={showVowelLength}
        locale={locale}
        coverage={coverage}
        onSelectRoot={onSelectRoot}
      />
      <MagneticTreeView
        activeRoot={activeRoot}
        selectedVerbId={selectedVerbId}
        showDots={showDots}
        showVowelLength={showVowelLength}
        zoomStep={zoomStep}
        locale={locale}
        onChangeZoom={(next) => onChangeZoom?.(next)}
        onSelectRoot={onSelectRoot}
        onSelectVerb={onSelectVerb}
        onPlayAudio={onPlayAudio}
      />
    </div>
  );
}
