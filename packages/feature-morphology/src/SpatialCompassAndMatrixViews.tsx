import React from "react";
import {
  COMPASS_GRID_SPEC,
  formatSyllableDisplay,
  MATRIX_PREFIX_IDS,
  PREFIX_BY_ID,
  PREFIXES_BY_SECTOR,
  type PrefixEntry,
  type VerbRoot,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, MagneticVerbBrick } from "@helle/ui";

export function SpatialCompassView({
  activeRoot,
  selectedVerbId,
  showDots,
  showVowelLength,
  locale,
  onSelectVerb,
  onPlayAudio,
}: {
  activeRoot: VerbRoot;
  selectedVerbId: string | null;
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  return (
    <div className="helle-grid-3">
      {COMPASS_GRID_SPEC.map((cell) => {
        if (cell.cellId === "CENTER") {
          return (
            <div key="CENTER" className="helle-compass-center">
              <span className="helle-meta-caption">
                {translate(locale, "tree.root.anchor")} · {activeRoot.cefr}
              </span>
              <strong className="helle-german-root-hero" lang="de">
                {formatSyllableDisplay(activeRoot.syllables, {
                  showDots,
                  showVowelLength,
                  syllablesWithLength: activeRoot.syllablesWithLength,
                })}
              </strong>
              <span className="helle-primary-meaning">{activeRoot.natural[locale]}</span>
              <AudioIconButton
                germanText={activeRoot.root}
                locale={locale}
                label={translate(locale, "inspector.listen")}
                onPlay={() => onPlayAudio(activeRoot.root, activeRoot.syllables)}
              />
            </div>
          );
        }

        const sectorPrefixIds = new Set<string>();
        for (const sector of cell.sectors) {
          for (const pfx of PREFIXES_BY_SECTOR.get(sector) ?? []) {
            sectorPrefixIds.add(pfx.id);
          }
        }

        const cellVerbs = activeRoot.derivatives.filter((d) => sectorPrefixIds.has(d.prefixId));

        return (
          <div
            key={cell.cellId}
            className="helle-card helle-compass-cell"
            data-empty={cellVerbs.length === 0 || undefined}
          >
            <div className="helle-meta-caption">{translate(locale, cell.i18nKey)}</div>
            {cellVerbs.length === 0 ? (
              <div className="helle-secondary-text">
                {translate(locale, "compass.emptyQuadrant")}
              </div>
            ) : (
              <div className="helle-stack-sm">
                {cellVerbs.map((v) => (
                  <div key={v.id} className="helle-stack-xs">
                    <MagneticVerbBrick
                      verb={v}
                      prefixSvgPath={PREFIX_BY_ID.get(v.prefixId)?.svgPath}
                      showDots={showDots}
                      showVowelLength={showVowelLength}
                      locale={locale}
                      selected={selectedVerbId === v.id}
                      onSelect={() => {
                        onSelectVerb(v.id);
                        onPlayAudio(v.verb, v.syllables);
                      }}
                    />
                    <span className="helle-secondary-text">{v.natural[locale]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function PrefixMatrixView({
  roots,
  showDots,
  showVowelLength,
  locale,
  onSelectRoot,
  onSelectVerb,
  onPlayAudio,
}: {
  roots: readonly VerbRoot[];
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const columns: PrefixEntry[] = MATRIX_PREFIX_IDS.map((id) => PREFIX_BY_ID.get(id)).filter(
    (p): p is PrefixEntry => p !== undefined,
  );

  return (
    <div className="helle-stack-sm">
      <div className="helle-meta-caption">
        {translate(locale, "matrix.showingCount", { shown: roots.length })}
      </div>
      <div className="helle-card helle-matrix-wrap">
        <table className="helle-matrix-table">
          <thead>
            <tr>
              <th className="helle-matrix-th">{translate(locale, "matrix.cornerHeader")}</th>
              {columns.map((pfx) => (
                <th key={pfx.id} className="helle-matrix-th" lang="de">
                  {pfx.prefix}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roots.map((root) => (
              <tr key={root.id}>
                <td className="helle-matrix-td" lang="de">
                  <button
                    type="button"
                    className="helle-pill-btn"
                    onClick={() => onSelectRoot(root.id)}
                  >
                    <strong>
                      {formatSyllableDisplay(root.syllables, {
                        showDots,
                        showVowelLength,
                        syllablesWithLength: root.syllablesWithLength,
                      })}
                    </strong>
                  </button>
                </td>
                {columns.map((pfx) => {
                  const hit = root.derivatives.find((d) => d.prefixId === pfx.id);
                  return (
                    <td key={`${root.id}-${pfx.id}`} className="helle-matrix-td">
                      {hit ? (
                        <button
                          type="button"
                          className="helle-matrix-cell-btn"
                          data-sep={hit.separability}
                          onClick={() => {
                            onSelectRoot(root.id);
                            onSelectVerb(hit.id);
                            onPlayAudio(hit.verb, hit.syllables);
                          }}
                        >
                          <div lang="de">
                            <strong>
                              {formatSyllableDisplay(hit.syllables, {
                                showDots,
                                showVowelLength,
                                syllablesWithLength: hit.syllablesWithLength,
                              })}
                            </strong>
                          </div>
                          <div className="helle-secondary-text">{hit.natural[locale]}</div>
                        </button>
                      ) : (
                        <span className="helle-meta-caption">·</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
