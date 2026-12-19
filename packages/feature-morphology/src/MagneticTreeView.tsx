import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  formatPresentDuForm,
  formatSyllableDisplay,
  PREFIX_BY_ID,
  type DerivedVerb,
  type Separability,
  type VerbRoot,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, MagneticVerbBrick, SfIcon } from "@helle/ui";

export type TreeZoomStep = 90 | 100 | 115;

interface MeasuredBranchPath {
  readonly id: string;
  readonly d: string;
  readonly startX: number;
  readonly startY: number;
  readonly endX: number;
  readonly endY: number;
  readonly separability: Separability;
  readonly active: boolean;
}

export function MagneticTreeView({
  activeRoot,
  selectedVerbId,
  showDots,
  showVowelLength,
  zoomStep,
  locale,
  onChangeZoom,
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
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rootAnchorRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const pinchDeltaRef = useRef(0);
  const [branches, setBranches] = useState<readonly MeasuredBranchPath[]>([]);

  const orderedDerivatives: readonly DerivedVerb[] = useMemo(
    () => [
      ...activeRoot.derivatives.filter((d) => d.separability === "SEPARABLE"),
      ...activeRoot.derivatives.filter((d) => d.separability === "DUAL_STRESS"),
      ...activeRoot.derivatives.filter((d) => d.separability === "INSEPARABLE"),
    ],
    [activeRoot.derivatives],
  );

  const activeVerb: DerivedVerb | undefined =
    orderedDerivatives.find((d) => d.id === selectedVerbId) ?? orderedDerivatives[0];

  const recomputeBranches = useCallback(() => {
    const svgEl = svgRef.current;
    const rootEl = rootAnchorRef.current;
    if (!svgEl || !rootEl) return;

    const svgRect = svgEl.getBoundingClientRect();
    const rootRect = rootEl.getBoundingClientRect();
    if (svgRect.width <= 0 || svgRect.height <= 0) return;

    const startX = 4;
    const startY = rootRect.top + rootRect.height / 2 - svgRect.top;
    const endX = Math.max(12, svgRect.width - 4);
    const c1X = (endX * 0.46).toFixed(1);
    const c2X = (endX * 0.54).toFixed(1);

    const next: MeasuredBranchPath[] = [];
    for (const verb of orderedDerivatives) {
      const btn = nodeRefs.current.get(verb.id);
      if (!btn) continue;
      const rect = btn.getBoundingClientRect();
      const endY = rect.top + rect.height / 2 - svgRect.top;
      const d = `M ${startX} ${startY.toFixed(1)} C ${c1X} ${startY.toFixed(1)}, ${c2X} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      next.push({
        id: verb.id,
        d,
        startX,
        startY,
        endX,
        endY,
        separability: verb.separability,
        active: activeVerb?.id === verb.id,
      });
    }
    setBranches((prev) => {
      if (
        prev.length === next.length &&
        prev.every(
          (item, i) =>
            item.id === next[i]?.id && item.d === next[i]?.d && item.active === next[i]?.active,
        )
      ) {
        return prev;
      }
      return next;
    });
  }, [activeVerb?.id, orderedDerivatives]);

  useLayoutEffect(() => {
    recomputeBranches();
  }, [recomputeBranches, zoomStep, showDots, showVowelLength, locale]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      recomputeBranches();
    });
    observer.observe(stageEl);
    for (const btn of nodeRefs.current.values()) {
      observer.observe(btn);
    }
    window.addEventListener("resize", recomputeBranches);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recomputeBranches);
    };
  }, [recomputeBranches, activeRoot.id]);

  // Support macOS trackpad pinch-to-zoom (ctrlKey wheel) and Cmd+scroll zoom on the tree canvas
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const onWheel = (ev: WheelEvent): void => {
      if (!ev.ctrlKey && !ev.metaKey) return;
      ev.preventDefault();
      pinchDeltaRef.current += ev.deltaY;
      if (pinchDeltaRef.current <= -28) {
        pinchDeltaRef.current = 0;
        onChangeZoom(zoomStep === 90 ? 100 : 115);
      } else if (pinchDeltaRef.current >= 28) {
        pinchDeltaRef.current = 0;
        onChangeZoom(zoomStep === 115 ? 100 : 90);
      }
    };

    stageEl.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stageEl.removeEventListener("wheel", onWheel);
    };
  }, [onChangeZoom, zoomStep]);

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

  const anchorDot = branches[0];

  return (
    <div className="helle-stack-md">
      <div className="helle-row-between-wrap">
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

      {/* True Dynamically Measured 1-to-1 Tree Stage */}
      <div ref={stageRef} className={`helle-true-tree-stage ${zoomClass}`}>
        {/* Left Root Card (Centered vertically so 1-to-1 branches fan cleanly) */}
        <div
          ref={rootAnchorRef}
          className="helle-root-anchor-card"
          data-testid="pinned-root-anchor"
        >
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

          <div className="helle-tree-legend">
            <span className="helle-meta-caption">{translate(locale, "tree.legend.separable")}</span>
            <span className="helle-meta-caption">
              {translate(locale, "tree.legend.inseparable")}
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

        {/* Exact 1-to-1 SVG Connector Column (Measured via getBoundingClientRect) */}
        <div className="helle-true-tree-connector" aria-hidden="true">
          <svg ref={svgRef} className="helle-true-tree-svg" data-testid="true-tree-svg">
            {anchorDot ? (
              <circle
                cx={anchorDot.startX}
                cy={anchorDot.startY}
                r={4}
                className="helle-tree-anchor-dot"
              />
            ) : null}
            {branches.map((br) => (
              <g key={br.id}>
                <path
                  d={br.d}
                  className="helle-tree-branch"
                  data-kind={br.separability}
                  data-active={br.active ? "true" : "false"}
                />
                <circle
                  cx={br.endX}
                  cy={br.endY}
                  r={br.active ? 3.6 : 2.5}
                  className="helle-tree-node-dot"
                  data-kind={br.separability}
                  data-active={br.active ? "true" : "false"}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Individual Derived Verb Nodes (1 card = 1 direct branch) */}
        <div className="helle-true-tree-nodes" data-testid="true-tree-nodes">
          {orderedDerivatives.map((v) => {
            const isSelected = activeVerb?.id === v.id;
            const pfx = PREFIX_BY_ID.get(v.prefixId);
            const badgeKey =
              v.separability === "SEPARABLE"
                ? "tree.badge.separable"
                : v.separability === "INSEPARABLE"
                  ? "tree.badge.inseparable"
                  : "tree.badge.dual";

            return (
              <button
                key={v.id}
                ref={(el) => {
                  if (el) nodeRefs.current.set(v.id, el);
                  else nodeRefs.current.delete(v.id);
                }}
                type="button"
                className="helle-tree-node-card"
                data-testid="tree-verb-node"
                data-kind={v.separability}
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
                    prefixSvgPath={pfx?.svgPath}
                    showDots={showDots}
                    showVowelLength={showVowelLength}
                    locale={locale}
                    selected={isSelected}
                    interactive={false}
                  />
                  <div className="helle-rail-row-gloss">
                    <strong>{v.natural[locale]}</strong>
                    <span className="helle-secondary-text">
                      {v.stressVariantNote
                        ? v.stressVariantNote[locale]
                        : pfx
                          ? `${v.prefix} (${pfx.literalGloss[locale]})`
                          : v.literal[locale]}
                    </span>
                  </div>
                </div>

                <div className="helle-row-wrap">
                  {v.falseFriendAlert?.[locale] ? (
                    <span className="helle-tag-warn">
                      {translate(locale, "inspector.falseFriend")}
                    </span>
                  ) : null}
                  <span className="helle-tag-chip">{translate(locale, badgeKey)}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Visual Sentence Bracket Preview for the Active Node */}
      {activeVerb ? (
        <div className="helle-card helle-row-between-wrap" data-testid="tree-live-sentence">
          <div className="helle-stack-xs">
            <span className="helle-meta-caption">
              {translate(locale, "tree.liveSentenceTitle", { verb: activeVerb.verb })}
            </span>
            <div className="helle-scoba-sentence-track" lang="de">
              <span className="helle-scoba-slot-v2">
                {translate(locale, "inspector.bracket.slotV2", {
                  token: activeVerb.clauses.hauptsatz.v2Token,
                })}
              </span>
              <span className="helle-scoba-slot-neutral">
                {activeVerb.clauses.hauptsatz.germanPlain}
              </span>
              {activeVerb.clauses.hauptsatz.closingToken ? (
                <span className="helle-scoba-slot-end">
                  {translate(locale, "inspector.bracket.slotEnd", {
                    token: activeVerb.clauses.hauptsatz.closingToken,
                  })}
                </span>
              ) : (
                <span className="helle-scoba-slot-empty">
                  {translate(locale, "tree.liveSentenceWelded")}
                </span>
              )}
            </div>
            <span className="helle-secondary-text">
              {activeVerb.clauses.hauptsatz.natural[locale]}
            </span>
          </div>
          <AudioIconButton
            germanText={activeVerb.clauses.hauptsatz.germanPlain}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(activeVerb.clauses.hauptsatz.germanPlain)}
          />
        </div>
      ) : null}
    </div>
  );
}
