import React, { useMemo } from "react";
import { VERB_ROOT_BY_ID, VERB_ROOTS, type VerbRoot } from "@helle/corpus";
import { MORPHOLOGY_VIEWS, type MorphologyViewId, type UiLocale } from "@helle/i18n";
import type { BerlinCoverageSnapshot } from "@helle/learning-engine";
import { MagneticTreeView, type TreeZoomStep } from "./MagneticTreeView";
import { RootChipBar } from "./RootChipBar";
import { PrefixMatrixView } from "./SpatialCompassAndMatrixViews";

export { CornelsenCompanionView } from "./CornelsenCompanionView";
export { MorphologyInspector, type InspectorContextGuide } from "./MorphologyInspector";
export { CasesSpaceView, NounsKompositaView } from "./NounsAndCasesViews";
export type { TreeZoomStep } from "./MagneticTreeView";

export function MorphologyWorkspace({
  activeView,
  activeCategoryId,
  selectedRootId,
  selectedVerbId,
  locale,
  showDots,
  showVowelLength = false,
  zoomStep = 100,
  coverage,
  onChangeZoom,
  onSelectRoot,
  onSelectVerb,
  onPlayAudio,
}: {
  activeView: MorphologyViewId;
  activeCategoryId: string | "ALL";
  selectedRootId: string;
  selectedVerbId: string | null;
  locale: UiLocale;
  showDots: boolean;
  showVowelLength?: boolean;
  zoomStep?: TreeZoomStep;
  coverage: BerlinCoverageSnapshot;
  onChangeZoom?: (next: TreeZoomStep) => void;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const filteredRoots = useMemo(() => {
    const matches = VERB_ROOTS.filter(
      (r) => activeCategoryId === "ALL" || r.categoryId === activeCategoryId,
    );
    return matches.length > 0 ? matches : VERB_ROOTS;
  }, [activeCategoryId]);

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
