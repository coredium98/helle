import React, { useMemo, useState } from "react";
import {
  CONNECTOR_MAGNETS,
  CORNELSEN_TOPICS,
  conjugateDerivedVerb,
  FUNCTIONAL_COLLOCATIONS,
  GENDER_SUFFIX_RULES,
  NOUN_ENTRIES,
  PREFIX_ENTRIES,
  SPATIAL_PREPOSITIONS,
  VERB_ROOTS,
  type CefrLevel,
  type DerivedVerb,
  type NounEntry,
  type VerbRoot,
} from "@helle/corpus";
import { MORPHOLOGY_VIEWS, translate, type MorphologyViewId, type UiLocale } from "@helle/i18n";
import { GenderBadge, MagneticVerbBrick, PrefixVectorGlyph, SatzklammerStage } from "@helle/ui";
import { formatSyllableDisplay } from "@helle/platform";
import type { BerlinCoverageSnapshot } from "@helle/learning-engine";

export interface MorphologyWorkspaceProps {
  activeView: MorphologyViewId;
  activeCategoryId: string | "ALL";
  activeCefr: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  selectedRootId: string;
  selectedVerbId: string | null;
  selectedNounId: string | null;
  locale: UiLocale;
  showDots: boolean;
  coverage: BerlinCoverageSnapshot;
  onSelectRoot: (rootId: string) => void;
  onSelectVerb: (verbId: string) => void;
  onSelectNoun: (nounId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}

const COMPASS_GRID_CELLS: Array<{
  key: string;
  titleFr: string;
  titleEn: string;
  prefixes: string[];
}> = [
  {
    key: "NW",
    titleFr: "↖ Retour (zurück-)",
    titleEn: "↖ Return (zurück-)",
    prefixes: ["zurück-"],
  },
  {
    key: "N",
    titleFr: "↑ Haut / Ouvert (auf-, über-, er-)",
    titleEn: "↑ Up / Over (auf-, über-, er-)",
    prefixes: ["auf-", "über-", "er-"],
  },
  {
    key: "NE",
    titleFr: "↗ Avant / Élan (vor-, los-, vorbei-)",
    titleEn: "↗ Ahead / Launch (vor-, los-, vorbei-)",
    prefixes: ["vor-", "los-", "vorbei-"],
  },
  {
    key: "W",
    titleFr: "→| Contact / Entrée (an-, ein-, wieder-)",
    titleEn: "→| Contact / In (an-, ein-, wieder-)",
    prefixes: ["an-", "ein-", "wieder-", "kennen-"],
  },
  { key: "CENTER", titleFr: "Racine centrale", titleEn: "Pinned Root", prefixes: [] },
  {
    key: "E",
    titleFr: "□→ Sortie / Traversée (aus-, mit-, durch-)",
    titleEn: "□→ Out / Through (aus-, mit-, durch-)",
    prefixes: ["aus-", "mit-", "durch-", "bei-", "hin-"],
  },
  {
    key: "SW",
    titleFr: "↙ Après / Réflexion (nach-)",
    titleEn: "↙ After / Reflect (nach-)",
    prefixes: ["nach-"],
  },
  {
    key: "S",
    titleFr: "↓ Détachement / Dessous (ab-, unter-)",
    titleEn: "↓ Off / Under (ab-, unter-)",
    prefixes: ["ab-", "unter-"],
  },
  {
    key: "SE",
    titleFr: "↘ Cible / Mutation (zu-, be-, ver-, ent-, um-)",
    titleEn: "↘ Target / Shift (zu-, be-, ver-, ent-, um-)",
    prefixes: ["zu-", "be-", "ver-", "ent-", "um-", "statt-"],
  },
];

const MATRIX_PREFIX_COLS = [
  "an-",
  "ab-",
  "auf-",
  "aus-",
  "ein-",
  "mit-",
  "vor-",
  "zu-",
  "be-",
  "ver-",
  "er-",
  "über-",
  "um-",
];

export function MorphologyWorkspace(props: MorphologyWorkspaceProps): React.ReactElement {
  const {
    activeView,
    activeCategoryId,
    activeCefr,
    activeCornelsenTopicId,
    selectedRootId,
    selectedVerbId,
    selectedNounId,
    locale,
    showDots,
    coverage,
    onSelectRoot,
    onSelectVerb,
    onSelectNoun,
    onPlayAudio,
  } = props;

  const prefixMap = useMemo(() => {
    const m = new Map<string, (typeof PREFIX_ENTRIES)[number]>();
    for (const p of PREFIX_ENTRIES) {
      m.set(p.id, p);
      m.set(p.prefix, p);
    }
    return m;
  }, []);

  const filteredRoots = useMemo(() => {
    return VERB_ROOTS.filter((r) => {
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
  }, [activeCategoryId, activeCefr, activeCornelsenTopicId]);

  const activeRoot: VerbRoot = useMemo(() => {
    return VERB_ROOTS.find((r) => r.id === selectedRootId) ?? filteredRoots[0] ?? VERB_ROOTS[0]!;
  }, [selectedRootId, filteredRoots]);

  if (activeView === MORPHOLOGY_VIEWS.NOUNS) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <h1 style={{ margin: "0 0 6px", fontSize: 22, lineHeight: "26px", fontWeight: 700 }}>
            {translate(locale, "nouns.title")}
          </h1>
          <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: 13 }}>
            {translate(locale, "nouns.rulePrinciple")}
          </p>
        </div>

        <section>
          <h2 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 600 }}>
            {translate(locale, "nouns.suffixRules")}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 12,
            }}
          >
            {(["DER", "DIE", "DAS"] as const).map((g) => (
              <div
                key={g}
                className="helle-card"
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <div>
                  <GenderBadge gender={g} />
                </div>
                {GENDER_SUFFIX_RULES.filter((r) => r.gender === g).map((rule) => (
                  <div
                    key={rule.id}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 8,
                      background: "var(--canvas-bg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <strong lang="de" style={{ fontSize: 16 }}>
                        {rule.suffix}
                      </strong>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "var(--status-ok)" }}>
                        {rule.reliabilityPercent} %
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                      {rule.explanation[locale]}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-tertiary)" }} lang="de">
                      {rule.examples.slice(0, 3).join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 600 }}>
            {translate(locale, "nouns.kompositaLab")}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 12,
            }}
          >
            {NOUN_ENTRIES.filter((n) => activeCefr === "ALL" || n.cefr === activeCefr).map(
              (noun) => {
                const isSelected = selectedNounId === noun.id;
                return (
                  <button
                    key={noun.id}
                    type="button"
                    className="helle-card"
                    onClick={() => {
                      onSelectNoun(noun.id);
                      onPlayAudio(`${noun.article} ${noun.noun}`, noun.syllables);
                    }}
                    style={{
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      boxShadow: isSelected ? "0 0 0 2px var(--accent-macos)" : undefined,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <GenderBadge gender={noun.gender} article={noun.article} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-tertiary)" }}>
                        {noun.cefr}
                      </span>
                    </div>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4 }}
                      lang="de"
                    >
                      {noun.bricks.map((b, idx) => {
                        const isLast = idx === noun.bricks.length - 1;
                        return (
                          <React.Fragment key={`${b.segment}-${idx}`}>
                            {idx > 0 ? (
                              <span style={{ color: "var(--ink-tertiary)" }}>+</span>
                            ) : null}
                            <span
                              style={{
                                padding: "4px 8px",
                                borderRadius: 7,
                                fontWeight: isLast ? 700 : 500,
                                background: isLast
                                  ? `var(--gender-${noun.gender.toLowerCase()}-bg)`
                                  : "var(--canvas-bg)",
                                color: isLast
                                  ? `var(--gender-${noun.gender.toLowerCase()})`
                                  : "var(--ink-primary)",
                                border: "1px solid var(--border-card)",
                              }}
                            >
                              {b.segment}
                            </span>
                          </React.Fragment>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{noun.meaning[locale]}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-tertiary)" }} lang="de">
                      {formatSyllableDisplay(noun.syllables, showDots)} · Pl. {noun.plural}
                    </div>
                  </button>
                );
              },
            )}
          </div>
        </section>
      </div>
    );
  }

  if (activeView === MORPHOLOGY_VIEWS.CASES) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <h1 style={{ margin: 0, fontSize: 22, lineHeight: "26px", fontWeight: 700 }}>
          {translate(locale, "cases.title")}
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 14,
          }}
        >
          {SPATIAL_PREPOSITIONS.map((sp) => (
            <div
              key={sp.id}
              className="helle-card"
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}
              >
                <strong lang="de" style={{ fontSize: 20 }}>
                  {sp.preposition}
                </strong>
                <span style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {sp.spatialLabel[locale]}
                </span>
              </div>

              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  background: "var(--morph-sep-prefix-bg)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--morph-sep-prefix)" }}>
                  →□ {translate(locale, "cases.wohin")} · {sp.wohinExample.verb}
                </div>
                <div lang="de" style={{ fontWeight: 600 }}>
                  {sp.wohinExample.de}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {sp.wohinExample.translation[locale]}
                </div>
              </div>

              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  background: "var(--morph-insep-bg)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--morph-insep)" }}>
                  [•] {translate(locale, "cases.wo")} · {sp.woExample.verb}
                </div>
                <div lang="de" style={{ fontWeight: 600 }}>
                  {sp.woExample.de}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {sp.woExample.translation[locale]}
                </div>
              </div>
            </div>
          ))}
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
            {translate(locale, "cases.connectors")}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: 12,
            }}
          >
            {CONNECTOR_MAGNETS.map((cm) => (
              <div
                key={cm.id}
                className="helle-card"
                style={{ display: "flex", flexDirection: "column", gap: 8 }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-macos)" }}>
                  {cm.groupName[locale]} ({cm.cefr})
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    padding: "6px 8px",
                    borderRadius: 6,
                    background: "var(--canvas-bg)",
                  }}
                >
                  {cm.visualFormula}
                </div>
                <div lang="de" style={{ fontSize: 15, fontWeight: 600 }}>
                  {cm.connectors.join(" · ")}
                </div>
                <div lang="de" style={{ color: "var(--ink-primary)" }}>
                  {cm.exampleDe}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {cm.translation[locale]}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
            Funktionsverbgefüge (B2-C1 · Cornelsen)
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: 12,
            }}
          >
            {FUNCTIONAL_COLLOCATIONS.map((fvg) => (
              <div
                key={fvg.id}
                className="helle-card"
                style={{ display: "flex", flexDirection: "column", gap: 6 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong lang="de">{formatSyllableDisplay(fvg.syllables, showDots)}</strong>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-tertiary)" }}>
                    {fvg.cefr} · {fvg.valency}
                  </span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{fvg.meaning[locale]}</div>
                <div lang="de" style={{ fontSize: 15 }}>
                  {fvg.exampleDe}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
                  {fvg.translation[locale]}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeView === MORPHOLOGY_VIEWS.MATRIX) {
    const matrixRoots = filteredRoots.slice(0, 18);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <RootChipBar
          roots={filteredRoots}
          activeRootId={activeRoot.id}
          showDots={showDots}
          locale={locale}
          coverage={coverage}
          onSelectRoot={onSelectRoot}
        />
        <div className="helle-card" style={{ overflowX: "auto", padding: 12 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                <th
                  style={{
                    textAlign: "left",
                    padding: "8px 10px",
                    borderBottom: "1px solid var(--divider-hairline)",
                  }}
                >
                  Racine \ Préfixe
                </th>
                {MATRIX_PREFIX_COLS.map((pfx) => (
                  <th
                    key={pfx}
                    lang="de"
                    style={{
                      textAlign: "left",
                      padding: "8px 8px",
                      fontSize: 14,
                      borderBottom: "1px solid var(--divider-hairline)",
                    }}
                  >
                    {pfx}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrixRoots.map((root) => (
                <tr key={root.id} style={{ borderBottom: "1px solid var(--divider-hairline)" }}>
                  <td style={{ padding: "8px 10px", fontWeight: 700 }} lang="de">
                    <button
                      type="button"
                      className="helle-pill-btn"
                      onClick={() => onSelectRoot(root.id)}
                      style={{ fontWeight: 700 }}
                    >
                      {formatSyllableDisplay(root.syllables, showDots)}
                    </button>
                  </td>
                  {MATRIX_PREFIX_COLS.map((pfx) => {
                    const hit = root.derivatives.find((d) => d.prefix === pfx);
                    return (
                      <td
                        key={`${root.id}-${pfx}`}
                        style={{ padding: "6px 6px", verticalAlign: "top" }}
                      >
                        {hit ? (
                          <button
                            type="button"
                            onClick={() => {
                              onSelectRoot(root.id);
                              onSelectVerb(hit.id);
                              onPlayAudio(hit.verb, hit.syllables);
                            }}
                            style={{
                              width: "100%",
                              textAlign: "left",
                              padding: "6px 8px",
                              borderRadius: 7,
                              border: "1px solid var(--border-card)",
                              background:
                                hit.separability === "SEPARABLE"
                                  ? "var(--morph-sep-prefix-bg)"
                                  : hit.separability === "DUAL_STRESS"
                                    ? "var(--morph-dual-bg)"
                                    : "var(--morph-insep-bg)",
                              color: "var(--ink-primary)",
                              cursor: "pointer",
                            }}
                          >
                            <div lang="de" style={{ fontSize: 14, fontWeight: 700 }}>
                              {formatSyllableDisplay(hit.syllables, showDots)}
                            </div>
                            <div style={{ fontSize: 11, color: "var(--ink-secondary)" }}>
                              {hit.natural[locale]}
                            </div>
                          </button>
                        ) : (
                          <span style={{ color: "var(--ink-tertiary)", paddingLeft: 8 }}>·</span>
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

  if (activeView === MORPHOLOGY_VIEWS.COMPASS) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <RootChipBar
          roots={filteredRoots}
          activeRootId={activeRoot.id}
          showDots={showDots}
          locale={locale}
          coverage={coverage}
          onSelectRoot={onSelectRoot}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          {COMPASS_GRID_CELLS.map((cell) => {
            if (cell.key === "CENTER") {
              return (
                <div
                  key="CENTER"
                  className="helle-card"
                  style={{
                    background: "var(--morph-root-bg)",
                    borderColor: "var(--accent-macos)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 8,
                    minHeight: 160,
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent-macos)" }}>
                    {translate(locale, "tree.root.anchor")} · {activeRoot.cefr}
                  </span>
                  <strong lang="de" style={{ fontSize: 26, color: "var(--morph-root)" }}>
                    {formatSyllableDisplay(activeRoot.syllables, showDots)}
                  </strong>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>
                    {activeRoot.natural[locale]}
                  </span>
                  <button
                    type="button"
                    className="helle-pill-btn"
                    onClick={() => onPlayAudio(activeRoot.root, activeRoot.syllables)}
                  >
                    🔊 {translate(locale, "inspector.listen")}
                  </button>
                </div>
              );
            }

            const cellVerbs = activeRoot.derivatives.filter((d) =>
              cell.prefixes.includes(d.prefix),
            );
            return (
              <div
                key={cell.key}
                className="helle-card"
                style={{
                  minHeight: 160,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: cellVerbs.length > 0 ? 1 : 0.6,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-tertiary)" }}>
                  {locale === "fr" ? cell.titleFr : cell.titleEn}
                </div>
                {cellVerbs.length === 0 ? (
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--ink-tertiary)",
                      marginTop: "auto",
                      marginBottom: "auto",
                    }}
                  >
                    Aucun dérivé actif sur ce quadrant
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {cellVerbs.map((v) => (
                      <div key={v.id} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <MagneticVerbBrick
                          verb={v}
                          prefixSvgPath={prefixMap.get(v.prefixId)?.svgPath}
                          showDots={showDots}
                          selected={selectedVerbId === v.id}
                          onSelect={() => {
                            onSelectVerb(v.id);
                            onPlayAudio(v.verb, v.syllables);
                          }}
                        />
                        <span
                          style={{ fontSize: 12, color: "var(--ink-secondary)", paddingLeft: 4 }}
                        >
                          {v.natural[locale]}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Default Reinvented View: 3-Rail Magnetic Stem Tree (Zero physics, deterministic spatial memory)
  const sepVerbs = activeRoot.derivatives.filter((d) => d.separability === "SEPARABLE");
  const dualVerbs = activeRoot.derivatives.filter((d) => d.separability === "DUAL_STRESS");
  const insepVerbs = activeRoot.derivatives.filter((d) => d.separability === "INSEPARABLE");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <RootChipBar
        roots={filteredRoots}
        activeRootId={activeRoot.id}
        showDots={showDots}
        locale={locale}
        coverage={coverage}
        onSelectRoot={onSelectRoot}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "230px minmax(0, 1fr)",
          gap: 22,
          alignItems: "start",
        }}
      >
        {/* Pinned Left Root Stem Anchor (Never floats, never collapses) */}
        <div
          className="helle-card"
          data-testid="pinned-root-anchor"
          style={{
            position: "sticky",
            top: 8,
            background: "var(--morph-root-bg)",
            borderColor: "rgba(0, 102, 204, 0.3)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent-macos)" }}>
              {translate(locale, "tree.root.anchor")}
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-tertiary)" }}>
              {activeRoot.cefr} · #{activeRoot.frequencyRank}
            </span>
          </div>

          <div lang="de" style={{ fontSize: 26, fontWeight: 700, color: "var(--morph-root)" }}>
            {formatSyllableDisplay(activeRoot.syllables, showDots)}
          </div>

          <div style={{ fontSize: 14, fontWeight: 600 }}>{activeRoot.natural[locale]}</div>
          <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
            {activeRoot.literal[locale]}
          </div>

          <div
            style={{
              fontSize: 12,
              padding: "7px 9px",
              borderRadius: 8,
              background: "var(--surface-card)",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
            lang="de"
          >
            <span>
              du{" "}
              {activeRoot.presentDuStem.endsWith("ß") ? "weißt" : `${activeRoot.presentDuStem}st`}
            </span>
            <span>
              {activeRoot.praeteritumIch} · {activeRoot.auxiliary} {activeRoot.partizipII}
            </span>
          </div>

          <button
            type="button"
            className="helle-pill-btn"
            onClick={() => onPlayAudio(activeRoot.root, activeRoot.syllables)}
          >
            🔊 {translate(locale, "inspector.listen")}
          </button>
        </div>

        {/* 3 Fixed Horizontal Grammatical Rails */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Rail 1: Separable Verbs */}
          <div
            className="helle-card"
            data-testid="tree-rail-separable"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--morph-sep-prefix)" }}>
              {translate(locale, "tree.rail.separable")} ({sepVerbs.length})
            </div>
            {sepVerbs.length === 0 ? (
              <div style={{ fontSize: 12, color: "var(--ink-tertiary)" }}>
                Aucun verbe séparable enregistré sur cette racine.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {sepVerbs.map((v) => (
                  <VerbRailRow
                    key={v.id}
                    verb={v}
                    svgPath={prefixMap.get(v.prefixId)?.svgPath}
                    showDots={showDots}
                    locale={locale}
                    selected={selectedVerbId === v.id}
                    onSelect={() => {
                      onSelectVerb(v.id);
                      onPlayAudio(v.verb, v.syllables);
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Rail 2: Stress-Shift Dual Prefixes (Wechselpräfixe B2-C1) */}
          <div
            className="helle-card"
            data-testid="tree-rail-dual"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--morph-dual)" }}>
                {translate(locale, "tree.rail.dual")} ({dualVerbs.length})
              </span>
              {dualVerbs.length === 0 ? (
                <button
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => {
                    onSelectRoot("root_v_fahren");
                    onSelectVerb("lex_v_umfahren_sep_01");
                  }}
                >
                  Voir exemple : ÚM·fahren vs um·FÁH·ren
                </button>
              ) : null}
            </div>
            {dualVerbs.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {dualVerbs.map((v) => (
                  <VerbRailRow
                    key={v.id}
                    verb={v}
                    svgPath={prefixMap.get(v.prefixId)?.svgPath}
                    showDots={showDots}
                    locale={locale}
                    selected={selectedVerbId === v.id}
                    onSelect={() => {
                      onSelectVerb(v.id);
                      onPlayAudio(v.verb, v.syllables);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div style={{ fontSize: 12, color: "var(--ink-tertiary)" }}>
                Cette racine n'a pas de paire homographe à bascule d'accent (clique sur le bouton
                pour explorer fahren ou setzen).
              </div>
            )}
          </div>

          {/* Rail 3: Inseparable Welded Verbs */}
          <div
            className="helle-card"
            data-testid="tree-rail-inseparable"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--morph-insep)" }}>
              {translate(locale, "tree.rail.inseparable")} ({insepVerbs.length})
            </div>
            {insepVerbs.length === 0 ? (
              <div style={{ fontSize: 12, color: "var(--ink-tertiary)" }}>
                Aucun verbe inséparable enregistré sur cette racine.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {insepVerbs.map((v) => (
                  <VerbRailRow
                    key={v.id}
                    verb={v}
                    svgPath={prefixMap.get(v.prefixId)?.svgPath}
                    showDots={showDots}
                    locale={locale}
                    selected={selectedVerbId === v.id}
                    onSelect={() => {
                      onSelectVerb(v.id);
                      onPlayAudio(v.verb, v.syllables);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function VerbRailRow({
  verb,
  svgPath,
  showDots,
  locale,
  selected,
  onSelect,
}: {
  verb: DerivedVerb;
  svgPath?: string;
  showDots: boolean;
  locale: UiLocale;
  selected: boolean;
  onSelect: () => void;
}): React.ReactElement {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "8px 10px",
        borderRadius: 10,
        background: selected ? "var(--accent-macos-soft)" : "var(--canvas-bg)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <MagneticVerbBrick
          verb={verb}
          prefixSvgPath={svgPath}
          showDots={showDots}
          selected={selected}
          onSelect={onSelect}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <strong style={{ fontSize: 14, color: "var(--ink-primary)" }}>
            {verb.natural[locale]}
          </strong>
          <span style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
            {verb.stressVariantNote ? verb.stressVariantNote[locale] : verb.literal[locale]}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {verb.falseFriendAlert ? (
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: "3px 7px",
              borderRadius: 6,
              background: "var(--status-warn-bg)",
              color: "var(--status-warn)",
            }}
          >
            Faux-ami
          </span>
        ) : null}
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: "3px 8px",
            borderRadius: 6,
            background: "var(--surface-card)",
            border: "1px solid var(--border-card)",
            color: "var(--ink-secondary)",
          }}
        >
          {verb.auxiliary} · {verb.valency} · {verb.cefr}
        </span>
      </div>
    </div>
  );
}

function RootChipBar({
  roots,
  activeRootId,
  showDots,
  locale,
  coverage,
  onSelectRoot,
}: {
  roots: VerbRoot[];
  activeRootId: string;
  showDots: boolean;
  locale: UiLocale;
  coverage: BerlinCoverageSnapshot;
  onSelectRoot: (id: string) => void;
}): React.ReactElement {
  const nextSuggestion =
    coverage.nextHighestLeverageRoot && coverage.nextHighestLeverageRoot.root.id !== activeRootId
      ? coverage.nextHighestLeverageRoot
      : roots.find((r) => r.id !== activeRootId)
        ? {
            root: roots.find((r) => r.id !== activeRootId)!,
            unlockedDerivativesGain: roots.find((r) => r.id !== activeRootId)!.derivatives.length,
          }
        : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {nextSuggestion ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 14px",
            borderRadius: 10,
            background: "var(--accent-macos-soft)",
            color: "var(--accent-macos)",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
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
            Ouvrir {nextSuggestion.root.root}
          </button>
        </div>
      ) : null}

      <div
        style={{
          display: "flex",
          flexWrap: "nowrap",
          overflowX: "auto",
          gap: 6,
          paddingBottom: 4,
          paddingRight: 28,
          WebkitMaskImage: "linear-gradient(to right, black 94%, transparent 100%)",
          maskImage: "linear-gradient(to right, black 94%, transparent 100%)",
        }}
      >
        {roots.map((r) => {
          const isCurrent = r.id === activeRootId;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelectRoot(r.id)}
              className="helle-pill-btn"
              data-primary={isCurrent}
              lang="de"
              style={{ fontSize: 14 }}
            >
              <span>{formatSyllableDisplay(r.syllables, showDots)}</span>
              <span style={{ opacity: 0.72, fontSize: 11 }}>{r.derivatives.length}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MorphologyInspector({
  selectedVerb,
  selectedNoun,
  locale,
  showDots,
  onPlayAudio,
}: {
  selectedVerb: DerivedVerb | null;
  selectedNoun: NounEntry | null;
  locale: UiLocale;
  showDots: boolean;
  onPlayAudio: (text: string, syllables?: string) => void;
}): React.ReactElement {
  const [clauseTab, setClauseTab] = useState<"hauptsatz" | "perfekt" | "nebensatz">("hauptsatz");

  if (selectedNoun && !selectedVerb) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <GenderBadge gender={selectedNoun.gender} article={selectedNoun.article} />
          <button
            type="button"
            className="helle-pill-btn"
            onClick={() =>
              onPlayAudio(`${selectedNoun.article} ${selectedNoun.noun}`, selectedNoun.syllables)
            }
          >
            🔊 {translate(locale, "inspector.listen")}
          </button>
        </div>

        <div lang="de" style={{ fontSize: 24, fontWeight: 700 }}>
          {selectedNoun.article} {formatSyllableDisplay(selectedNoun.syllables, showDots)}
        </div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{selectedNoun.meaning[locale]}</div>
        <div style={{ fontSize: 12, color: "var(--ink-secondary)" }} lang="de">
          Pluriel : {selectedNoun.plural}
        </div>

        {selectedNoun.falseFriendAlert ? (
          <div
            style={{
              padding: 10,
              borderRadius: 8,
              background: "var(--status-warn-bg)",
              color: "var(--status-warn)",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {selectedNoun.falseFriendAlert[locale]}
          </div>
        ) : null}

        <div className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div lang="de" style={{ fontWeight: 600 }}>
            {selectedNoun.berlinExample.de}
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
            {selectedNoun.berlinExample.translation[locale]}
          </div>
        </div>
      </div>
    );
  }

  if (!selectedVerb) {
    return (
      <div style={{ color: "var(--ink-tertiary)", paddingTop: 24 }}>
        {translate(locale, "inspector.empty")}
      </div>
    );
  }

  const root = VERB_ROOTS.find((r) => r.id === selectedVerb.rootId)!;
  const pfx = PREFIX_ENTRIES.find((p) => p.id === selectedVerb.prefixId);
  const cornelsen = CORNELSEN_TOPICS.find((c) => c.id === selectedVerb.cornelsenTopicId);
  const isSepVariant =
    selectedVerb.separability === "SEPARABLE" ||
    (selectedVerb.separability === "DUAL_STRESS" && selectedVerb.stressedSyllableIndex === 0);

  const conjRows = conjugateDerivedVerb(
    {
      root: root.root,
      presentDuStem: root.presentDuStem,
      presentErForm: root.presentErForm,
      praeteritumIch: root.praeteritumIch,
    },
    selectedVerb.prefix,
    selectedVerb.separability,
    isSepVariant,
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 8px",
            borderRadius: 6,
            background: "var(--surface-card)",
            border: "1px solid var(--border-card)",
          }}
        >
          {selectedVerb.cefr} · {selectedVerb.auxiliary} · {selectedVerb.valency}
        </span>
        <button
          type="button"
          className="helle-pill-btn"
          data-primary="true"
          onClick={() => onPlayAudio(selectedVerb.verb, selectedVerb.syllables)}
        >
          🔊 {translate(locale, "inspector.listen")}
        </button>
      </div>

      <div>
        <div lang="de" style={{ fontSize: 24, fontWeight: 700 }}>
          {formatSyllableDisplay(selectedVerb.syllables, showDots)}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-tertiary)", marginTop: 2 }}>
          {translate(locale, "inspector.phonetics.guide")} : {selectedVerb.phonetics[locale]}
        </div>
      </div>

      {cornelsen ? (
        <div style={{ fontSize: 11, color: "var(--accent-macos)", fontWeight: 600 }}>
          Cornelsen Grammatik aktiv : {cornelsen.chapterCode}
        </div>
      ) : null}

      {selectedVerb.falseFriendAlert ? (
        <div
          style={{
            padding: 10,
            borderRadius: 8,
            background: "var(--status-warn-bg)",
            color: "var(--status-warn)",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {selectedVerb.falseFriendAlert[locale]}
        </div>
      ) : null}

      <div className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-tertiary)" }}>
          {translate(locale, "inspector.meaning.natural")}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{selectedVerb.natural[locale]}</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-tertiary)", marginTop: 4 }}>
          {translate(locale, "inspector.meaning.literal")}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
          {selectedVerb.literal[locale]}
        </div>
      </div>

      {pfx ? (
        <div
          className="helle-card"
          style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}
        >
          <span style={{ color: "var(--accent-macos)" }}>
            <PrefixVectorGlyph svgPath={pfx.svgPath} size={26} />
          </span>
          <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>
            <strong lang="de" style={{ fontSize: 14, color: "var(--ink-primary)" }}>
              {pfx.prefix}
            </strong>{" "}
            : {pfx.spatialVector[locale]}
          </div>
        </div>
      ) : null}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700 }}>
          {translate(locale, "inspector.satzklammer")}
        </div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {(["hauptsatz", "perfekt", "nebensatz"] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              className="helle-pill-btn"
              data-primary={clauseTab === kind}
              onClick={() => setClauseTab(kind)}
            >
              {translate(locale, `inspector.clause.${kind}`)}
            </button>
          ))}
        </div>
        <SatzklammerStage
          clause={selectedVerb.clauses[clauseTab]}
          clauseKind={clauseTab}
          locale={locale}
          onPlayAudio={(txt) => onPlayAudio(txt)}
        />
      </div>

      <div className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700 }}>
          {translate(locale, "inspector.conjugation")}
        </div>
        {conjRows.map((row) => (
          <div
            key={row.person}
            style={{
              display: "grid",
              gridTemplateColumns: "68px 1fr 1fr",
              gap: 6,
              fontSize: 13,
              padding: "4px 0",
              borderBottom: "1px solid var(--divider-hairline)",
            }}
          >
            <span style={{ color: "var(--ink-tertiary)", fontSize: 12 }}>{row.person}</span>
            <span
              lang="de"
              style={{
                fontSize: 14,
                fontWeight: row.hasStemMutation ? 700 : 500,
                color: row.hasStemMutation ? "var(--accent-macos)" : "var(--ink-primary)",
              }}
            >
              {row.praesens.replace(`${row.person} `, "")}
            </span>
            <span lang="de" style={{ fontSize: 14, color: "var(--ink-secondary)" }}>
              {row.praeteritum.replace(`${row.person} `, "")}
            </span>
          </div>
        ))}
        <div style={{ fontSize: 12, color: "var(--ink-secondary)", paddingTop: 2 }}>
          {selectedVerb.spokenRegisterNote[locale]}
        </div>
      </div>
    </div>
  );
}
