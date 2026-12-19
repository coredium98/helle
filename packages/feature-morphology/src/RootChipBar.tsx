import React, { useEffect, useRef } from "react";
import { formatSyllableDisplay, type VerbRoot } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import type { BerlinCoverageSnapshot } from "@helle/learning-engine";

export function RootChipBar({
  roots,
  activeRootId,
  showDots,
  showVowelLength,
  locale,
  coverage,
  onSelectRoot,
}: {
  roots: readonly VerbRoot[];
  activeRootId: string;
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  coverage: BerlinCoverageSnapshot;
  onSelectRoot: (id: string) => void;
}): React.ReactElement {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeRootId]);

  const fallbackNext = roots.find((r) => r.id !== activeRootId);
  const candidateLeverage = coverage.nextHighestLeverageRoot;
  const leverageInVisibleRoots =
    candidateLeverage &&
    candidateLeverage.root.id !== activeRootId &&
    roots.some((r) => r.id === candidateLeverage.root.id)
      ? candidateLeverage
      : null;
  const nextSuggestion =
    leverageInVisibleRoots ??
    (fallbackNext
      ? {
          root: fallbackNext,
          unlockedDerivativesGain: fallbackNext.derivatives.length,
        }
      : null);

  return (
    <div className="helle-stack-sm">
      {nextSuggestion ? (
        <div className="helle-banner-accent">
          <span>
            {translate(locale, "tree.nextBestRoot", {
              verb: nextSuggestion.root.root,
              gain: nextSuggestion.unlockedDerivativesGain,
            })}
          </span>
          <button
            type="button"
            className="helle-pill-btn"
            onClick={() => onSelectRoot(nextSuggestion.root.id)}
          >
            {translate(locale, "tree.root.openSuggestion", { verb: nextSuggestion.root.root })}
          </button>
        </div>
      ) : null}

      <div className="helle-root-strip">
        {roots.map((r) => {
          const isCurrent = r.id === activeRootId;
          return (
            <button
              key={r.id}
              ref={isCurrent ? activeBtnRef : undefined}
              type="button"
              onClick={() => onSelectRoot(r.id)}
              className="helle-pill-btn helle-root-pill"
              data-primary={isCurrent}
              lang="de"
            >
              <span>
                {formatSyllableDisplay(r.syllables, {
                  showDots,
                  showVowelLength,
                  syllablesWithLength: r.syllablesWithLength,
                })}
              </span>
              <span className="helle-root-pill-count">{r.derivatives.length}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
