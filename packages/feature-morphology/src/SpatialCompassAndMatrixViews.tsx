import React, { useMemo, useState } from "react";
import {
  COMPASS_GRID_SPEC,
  formatSyllableDisplay,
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
  activeRoot,
  selectedVerbId,
  roots,
  showDots,
  showVowelLength,
  locale,
  onSelectRoot,
  onSelectVerb,
  onPlayAudio,
}: {
  activeRoot: VerbRoot;
  selectedVerbId: string | null;
  roots: readonly VerbRoot[];
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const [compareFamily, setCompareFamily] = useState(false);

  const siblingRoots = useMemo(() => {
    return roots
      .filter((r) => r.id !== activeRoot.id && r.categoryId === activeRoot.categoryId)
      .sort((a, b) => a.frequencyRank - b.frequencyRank)
      .slice(0, 2);
  }, [activeRoot.categoryId, activeRoot.id, roots]);

  const rootDisplay = formatSyllableDisplay(activeRoot.syllables, {
    showDots,
    showVowelLength,
    syllablesWithLength: activeRoot.syllablesWithLength,
  });

  const comparisonPrefixes: readonly PrefixEntry[] = useMemo(() => {
    const seen = new Set<string>();
    const list: PrefixEntry[] = [];
    for (const r of [activeRoot, ...siblingRoots]) {
      for (const d of r.derivatives) {
        if (seen.has(d.prefixId)) continue;
        seen.add(d.prefixId);
        const pfx = PREFIX_BY_ID.get(d.prefixId);
        if (pfx) list.push(pfx);
      }
    }
    return list;
  }, [activeRoot, siblingRoots]);

  return (
    <div className="helle-stack-sm" data-testid="single-verb-matrix">
      <div className="helle-row-between-wrap">
        <div className="helle-stack-xs">
          <strong>
            {translate(locale, "matrix.singleTitle", {
              root: rootDisplay,
              meaning: activeRoot.natural[locale],
            })}
          </strong>
          <span className="helle-secondary-text">{translate(locale, "matrix.singleSubtitle")}</span>
        </div>
        {siblingRoots.length > 0 ? (
          <button
            type="button"
            className="helle-pill-btn"
            data-testid="matrix-toggle-family"
            onClick={() => setCompareFamily((v) => !v)}
          >
            {compareFamily
              ? translate(locale, "matrix.hideFamily", { root: rootDisplay })
              : translate(locale, "matrix.compareFamily", { count: siblingRoots.length + 1 })}
          </button>
        ) : null}
      </div>

      {!compareFamily ? (
        <div className="helle-card helle-matrix-wrap">
          <table className="helle-matrix-table">
            <thead>
              <tr>
                <th className="helle-matrix-th">{translate(locale, "matrix.col.prefix")}</th>
                <th className="helle-matrix-th">
                  {translate(locale, "matrix.col.verb", { root: rootDisplay })}
                </th>
                <th className="helle-matrix-th">{translate(locale, "matrix.col.bracket")}</th>
                <th className="helle-matrix-th">{translate(locale, "matrix.col.example")}</th>
              </tr>
            </thead>
            <tbody>
              {activeRoot.derivatives.map((d) => {
                const pfx = PREFIX_BY_ID.get(d.prefixId);
                const badgeKey =
                  d.separability === "SEPARABLE"
                    ? "tree.badge.separable"
                    : d.separability === "INSEPARABLE"
                      ? "tree.badge.inseparable"
                      : "tree.badge.dual";
                const isSelected = selectedVerbId === d.id;

                return (
                  <tr key={d.id}>
                    <td className="helle-matrix-td">
                      <strong lang="de">{d.prefix}</strong>
                      {pfx ? (
                        <div className="helle-secondary-text">{pfx.literalGloss[locale]}</div>
                      ) : null}
                    </td>
                    <td className="helle-matrix-td">
                      <button
                        type="button"
                        className="helle-matrix-cell-btn"
                        data-sep={d.separability}
                        data-selected={isSelected || undefined}
                        onClick={() => {
                          onSelectVerb(d.id);
                          onPlayAudio(d.verb, d.syllables);
                        }}
                      >
                        <div lang="de">
                          <strong>
                            {formatSyllableDisplay(d.syllables, {
                              showDots,
                              showVowelLength,
                              syllablesWithLength: d.syllablesWithLength,
                            })}
                          </strong>
                        </div>
                        <div className="helle-secondary-text">{d.natural[locale]}</div>
                      </button>
                    </td>
                    <td className="helle-matrix-td">
                      <span className="helle-tag-chip">{translate(locale, badgeKey)}</span>
                    </td>
                    <td className="helle-matrix-td">
                      <div lang="de">{d.clauses.hauptsatz.germanPlain}</div>
                      <div className="helle-secondary-text">
                        {d.clauses.hauptsatz.natural[locale]}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="helle-card helle-matrix-wrap">
          <table className="helle-matrix-table">
            <thead>
              <tr>
                <th className="helle-matrix-th">{translate(locale, "matrix.col.prefix")}</th>
                {[activeRoot, ...siblingRoots].map((r) => (
                  <th key={r.id} className="helle-matrix-th" lang="de">
                    <button
                      type="button"
                      className="helle-pill-btn"
                      data-primary={r.id === activeRoot.id ? "true" : undefined}
                      onClick={() => onSelectRoot(r.id)}
                    >
                      <strong>
                        {formatSyllableDisplay(r.syllables, {
                          showDots,
                          showVowelLength,
                          syllablesWithLength: r.syllablesWithLength,
                        })}
                      </strong>
                      <span className="helle-meta-caption">({r.natural[locale]})</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonPrefixes.map((pfx) => (
                <tr key={pfx.id}>
                  <td className="helle-matrix-td">
                    <strong lang="de">{pfx.prefix}</strong>
                    <div className="helle-secondary-text">{pfx.literalGloss[locale]}</div>
                  </td>
                  {[activeRoot, ...siblingRoots].map((r) => {
                    const hits = r.derivatives.filter((d) => d.prefixId === pfx.id);
                    return (
                      <td key={`${r.id}-${pfx.id}`} className="helle-matrix-td">
                        {hits.length > 0 ? (
                          <div className="helle-stack-xs">
                            {hits.map((hit) => (
                              <button
                                key={hit.id}
                                type="button"
                                className="helle-matrix-cell-btn"
                                data-sep={hit.separability}
                                onClick={() => {
                                  onSelectRoot(r.id);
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
                            ))}
                          </div>
                        ) : (
                          <span className="helle-meta-caption">-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
