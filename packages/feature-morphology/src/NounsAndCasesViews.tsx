import React, { useState } from "react";
import {
  ADJECTIVE_ENTRIES,
  CONNECTOR_MAGNETS,
  FIXED_CASE_PREPOSITIONS,
  formatSyllableDisplay,
  FUNCTIONAL_COLLOCATIONS,
  GENDER_SUFFIX_RULES,
  GRAMMATICAL_GENDERS,
  NOUN_ENTRIES,
  SPATIAL_PREPOSITIONS,
  type CefrLevel,
  type GrammaticalGender,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, GenderBadge, SpatialVectorBadge } from "@helle/ui";

interface BuilderBrickChoice {
  id: string;
  segment: string;
  gender: GrammaticalGender;
  article: "der" | "die" | "das";
  gloss: { fr: string; en: string };
}

const KOMPOSITA_BUILDER_BRICKS: readonly BuilderBrickChoice[] = [
  {
    id: "kb_miet",
    segment: "Miet",
    gender: "DIE",
    article: "die",
    gloss: { fr: "loyer (die Miete)", en: "rent (die Miete)" },
  },
  {
    id: "kb_finanz",
    segment: "Finanz",
    gender: "DIE",
    article: "die",
    gloss: { fr: "finance (die Finanz)", en: "finance (die Finanz)" },
  },
  {
    id: "kb_pruefungs",
    segment: "Prüfungs",
    gender: "DIE",
    article: "die",
    gloss: { fr: "d'audit (die Prüfung)", en: "audit (die Prüfung)" },
  },
  {
    id: "kb_vertrag",
    segment: "Vertrag",
    gender: "DER",
    article: "der",
    gloss: { fr: "contrat (der)", en: "contract (der)" },
  },
  {
    id: "kb_amt",
    segment: "Amt",
    gender: "DAS",
    article: "das",
    gloss: { fr: "office public (das)", en: "public office (das)" },
  },
  {
    id: "kb_bericht",
    segment: "Bericht",
    gender: "DER",
    article: "der",
    gloss: { fr: "rapport (der)", en: "report (der)" },
  },
  {
    id: "kb_karte",
    segment: "Karte",
    gender: "DIE",
    article: "die",
    gloss: { fr: "carte (die)", en: "card (die)" },
  },
];

export function NounsKompositaView({
  activeCefr,
  selectedNounId,
  selectedAdjectiveId,
  showDots,
  showVowelLength,
  locale,
  onSelectNoun,
  onSelectAdjective,
  onPlayAudio,
}: {
  activeCefr: CefrLevel | "ALL";
  selectedNounId: string | null;
  selectedAdjectiveId: string | null;
  showDots: boolean;
  showVowelLength: boolean;
  locale: UiLocale;
  onSelectNoun: (nounId: string) => void;
  onSelectAdjective: (adjId: string) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const [assembledIds, setAssembledIds] = useState<string[]>(["kb_miet", "kb_vertrag"]);

  const assembledBricks = assembledIds
    .map((id) => KOMPOSITA_BUILDER_BRICKS.find((b) => b.id === id))
    .filter((b): b is BuilderBrickChoice => b !== undefined);

  const headBrick = assembledBricks[assembledBricks.length - 1];
  const combinedSurface = assembledBricks
    .map((b, i) => (i === 0 ? b.segment : b.segment.toLowerCase()))
    .join("");

  return (
    <div className="helle-stack-lg">
      <div>
        <h1 className="helle-page-title">{translate(locale, "nouns.title")}</h1>
        <p className="helle-subtitle">{translate(locale, "nouns.rulePrinciple")}</p>
      </div>

      {/* L1-Specific Gender Contrast Card (FR-QC gender-flip guard vs EN-US genderless L1 hooks) */}
      <div className="helle-l1-bridge-box">
        <strong>{translate(locale, "nouns.l1GenderNote.title")}</strong>
        <span className="helle-secondary-text">{translate(locale, "nouns.l1GenderNote.body")}</span>
      </div>

      {/* Filtered Berlin Nouns & Komposita Cards (directly above the fold so Top Toolbar CEFR filter responds immediately) */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "nouns.kompositaLab")}</h2>
        <div className="helle-grid-auto-cards">
          {NOUN_ENTRIES.filter((n) => activeCefr === "ALL" || n.cefr === activeCefr).map((noun) => {
            const isSelected = selectedNounId === noun.id;
            return (
              <button
                key={noun.id}
                type="button"
                className="helle-card-interactive helle-stack-sm"
                data-selected={isSelected}
                onClick={() => {
                  onSelectNoun(noun.id);
                  onPlayAudio(`${noun.article} ${noun.noun}`, noun.syllables);
                }}
              >
                <div className="helle-row-between">
                  <GenderBadge gender={noun.gender} article={noun.article} />
                  <div className="helle-row-wrap">
                    {noun.falseFriendAlert?.[locale] ? (
                      <span className="helle-tag-warn">
                        {translate(locale, "inspector.falseFriend")}
                      </span>
                    ) : null}
                    <span className="helle-meta-caption">{noun.cefr}</span>
                  </div>
                </div>

                <div className="helle-row-wrap" lang="de">
                  {noun.bricks.map((b, idx) => {
                    const isLast = idx === noun.bricks.length - 1;
                    return (
                      <React.Fragment key={`${b.segment}-${idx}`}>
                        {idx > 0 ? <span className="helle-meta-caption">+</span> : null}
                        <span
                          className="helle-komposita-brick"
                          data-head={isLast ? noun.gender : undefined}
                        >
                          {b.segment}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>

                <div className="helle-primary-meaning">{noun.meaning[locale]}</div>
                <div className="helle-meta-caption" lang="de">
                  {formatSyllableDisplay(noun.syllables, {
                    showDots,
                    showVowelLength,
                    syllablesWithLength: noun.syllablesWithLength,
                  })}{" "}
                  · {translate(locale, "nouns.pluralShort", { plural: noun.plural })}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* High-Frequency Adjectives & False Friends */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "nouns.adjectivesTitle")}</h2>
        <div className="helle-grid-auto-cards">
          {ADJECTIVE_ENTRIES.filter((a) => activeCefr === "ALL" || a.cefr === activeCefr).map(
            (adj) => {
              const isSelected = selectedAdjectiveId === adj.id;
              return (
                <button
                  key={adj.id}
                  type="button"
                  className="helle-card-interactive helle-stack-xs"
                  data-selected={isSelected}
                  onClick={() => {
                    onSelectAdjective(adj.id);
                    onPlayAudio(adj.lemma, adj.syllables);
                  }}
                >
                  <div className="helle-row-between">
                    <strong className="helle-german-title" lang="de">
                      {formatSyllableDisplay(adj.syllables, showDots)}
                    </strong>
                    <div className="helle-row-wrap">
                      {adj.falseFriendAlert?.[locale] ? (
                        <span className="helle-tag-warn">
                          {translate(locale, "inspector.falseFriend")}
                        </span>
                      ) : null}
                      <span className="helle-meta-caption">{adj.cefr}</span>
                    </div>
                  </div>
                  <div className="helle-primary-meaning">{adj.meaning[locale]}</div>
                  <div className="helle-secondary-text" lang="de">
                    {adj.berlinExample.de}
                  </div>
                </button>
              );
            },
          )}
        </div>
      </section>

      {/* Interactive Komposita Last-Brick Assembler */}
      <section className="helle-card helle-stack-sm">
        <div className="helle-row-between-wrap">
          <h2 className="helle-section-title">{translate(locale, "nouns.builderTitle")}</h2>
          <button type="button" className="helle-pill-btn" onClick={() => setAssembledIds([])}>
            {translate(locale, "nouns.builderReset")}
          </button>
        </div>
        <p className="helle-secondary-text">{translate(locale, "nouns.builderHint")}</p>

        <div className="helle-row-wrap">
          {KOMPOSITA_BUILDER_BRICKS.map((brick) => (
            <button
              key={brick.id}
              type="button"
              className="helle-pill-btn"
              onClick={() =>
                setAssembledIds((prev) =>
                  prev.length >= 3
                    ? [prev[1] ?? brick.id, prev[2] ?? brick.id, brick.id]
                    : [...prev, brick.id],
                )
              }
            >
              <span lang="de">+{brick.segment}</span>
              <span className="helle-meta-caption">({brick.article})</span>
            </button>
          ))}
        </div>

        {headBrick ? (
          <div className="helle-inset-well helle-row-between-wrap">
            <div className="helle-row-wrap" lang="de">
              <GenderBadge gender={headBrick.gender} article={headBrick.article} />
              {assembledBricks.map((b, idx) => {
                const isHead = idx === assembledBricks.length - 1;
                return (
                  <React.Fragment key={`${b.id}-${idx}`}>
                    {idx > 0 ? <span className="helle-meta-caption">+</span> : null}
                    <span
                      className="helle-komposita-brick"
                      data-head={isHead ? headBrick.gender : undefined}
                    >
                      {b.segment}
                    </span>
                  </React.Fragment>
                );
              })}
              <strong className="helle-german-title">
                = {headBrick.article} {combinedSurface}
              </strong>
            </div>

            <AudioIconButton
              germanText={`${headBrick.article} ${combinedSurface}`}
              locale={locale}
              label={translate(locale, "inspector.listen")}
              onPlay={() => onPlayAudio(`${headBrick.article} ${combinedSurface}`)}
            />
          </div>
        ) : null}
      </section>

      {/* Deterministic Gender Suffix Predictors */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "nouns.suffixRules")}</h2>
        <div className="helle-grid-3">
          {GRAMMATICAL_GENDERS.map((g) => (
            <div key={g} className="helle-card helle-stack-sm">
              <div>
                <GenderBadge gender={g} />
              </div>
              {GENDER_SUFFIX_RULES.filter((r) => r.gender === g).map((rule) => (
                <div key={rule.id} className="helle-inset-well helle-stack-xs">
                  <div className="helle-row-between">
                    <strong lang="de">{rule.suffix}</strong>
                    <span className="helle-tag-ok">{rule.reliabilityPercent} %</span>
                  </div>
                  <div className="helle-secondary-text">{rule.explanation[locale]}</div>
                  <div className="helle-meta-caption" lang="de">
                    {rule.examples.slice(0, 3).join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CasesSpaceView({
  showDots,
  locale,
  onPlayAudio,
}: {
  showDots: boolean;
  locale: UiLocale;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  return (
    <div className="helle-stack-lg">
      <h1 className="helle-page-title">{translate(locale, "cases.title")}</h1>

      {/* All 9 Two-Way Spatial Wechselpräpositionen */}
      <div className="helle-grid-auto-wide">
        {SPATIAL_PREPOSITIONS.map((sp) => (
          <div key={sp.id} className="helle-card helle-stack-sm">
            <div className="helle-row-between">
              <strong className="helle-german-title" lang="de">
                {sp.preposition}
              </strong>
              <span className="helle-secondary-text">{sp.spatialLabel[locale]}</span>
            </div>

            <div className="helle-case-box-wohin">
              <div className="helle-row-between">
                <span className="helle-row-wrap helle-meta-caption">
                  <SpatialVectorBadge mode="WOHIN" />
                  <span>
                    {translate(locale, "cases.wohin")} · {sp.wohinExample.verb[locale]}
                  </span>
                </span>
                <AudioIconButton
                  germanText={sp.wohinExample.de}
                  locale={locale}
                  onPlay={() => onPlayAudio(sp.wohinExample.de)}
                />
              </div>
              <div lang="de">
                <strong>{sp.wohinExample.de}</strong>
              </div>
              <div className="helle-secondary-text">{sp.wohinExample.translation[locale]}</div>
            </div>

            <div className="helle-case-box-wo">
              <div className="helle-row-between">
                <span className="helle-row-wrap helle-meta-caption">
                  <SpatialVectorBadge mode="WO" />
                  <span>
                    {translate(locale, "cases.wo")} · {sp.woExample.verb[locale]}
                  </span>
                </span>
                <AudioIconButton
                  germanText={sp.woExample.de}
                  locale={locale}
                  onPlay={() => onPlayAudio(sp.woExample.de)}
                />
              </div>
              <div lang="de">
                <strong>{sp.woExample.de}</strong>
              </div>
              <div className="helle-secondary-text">{sp.woExample.translation[locale]}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Fixed-Case Prepositions (Accusative, Dative, Administrative Genitive) */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "cases.fixedPreps")}</h2>
        <div className="helle-grid-auto-cards">
          {FIXED_CASE_PREPOSITIONS.map((fp) => (
            <div key={fp.id} className="helle-card helle-stack-sm">
              <div className="helle-row-between">
                <strong className="helle-secondary-text">{fp.title[locale]}</strong>
                <span className="helle-meta-caption">{fp.cefr}</span>
              </div>
              <div lang="de">
                <strong>{fp.prepositions.join(" · ")}</strong>
              </div>
              <div className="helle-row-between">
                <span lang="de">{fp.exampleDe}</span>
                <AudioIconButton
                  germanText={fp.exampleDe}
                  locale={locale}
                  onPlay={() => onPlayAudio(fp.exampleDe)}
                />
              </div>
              <div className="helle-secondary-text">{fp.translation[locale]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* The 3 Word-Order Connector Magnets */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "cases.connectors")}</h2>
        <div className="helle-grid-auto-cards">
          {CONNECTOR_MAGNETS.map((cm) => (
            <div key={cm.id} className="helle-card helle-stack-sm">
              <div className="helle-row-between">
                <strong>{cm.groupName[locale]}</strong>
                <span className="helle-meta-caption">{cm.cefr}</span>
              </div>
              <div className="helle-formula-code">{cm.visualFormula[locale]}</div>
              <div lang="de">
                <strong>{cm.connectors.join(" · ")}</strong>
              </div>
              <div className="helle-row-between">
                <span lang="de">{cm.exampleDe}</span>
                <AudioIconButton
                  germanText={cm.exampleDe}
                  locale={locale}
                  onPlay={() => onPlayAudio(cm.exampleDe)}
                />
              </div>
              <div className="helle-secondary-text">{cm.translation[locale]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Noun-Verb Collocations (Funktionsverbgefüge B1-C1) */}
      <section className="helle-stack-sm">
        <h2 className="helle-section-title">{translate(locale, "cases.fvgTitle")}</h2>
        <div className="helle-grid-auto-cards">
          {FUNCTIONAL_COLLOCATIONS.map((fvg) => (
            <div key={fvg.id} className="helle-card helle-stack-xs">
              <div className="helle-row-between">
                <strong lang="de">{formatSyllableDisplay(fvg.syllables, showDots)}</strong>
                <span className="helle-meta-caption">
                  {fvg.cefr} · {fvg.valency}
                </span>
              </div>
              <div className="helle-primary-meaning">{fvg.meaning[locale]}</div>
              <div className="helle-row-between">
                <span lang="de">{fvg.exampleDe}</span>
                <AudioIconButton
                  germanText={fvg.exampleDe}
                  locale={locale}
                  onPlay={() => onPlayAudio(fvg.exampleDe)}
                />
              </div>
              <div className="helle-secondary-text">{fvg.translation[locale]}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
