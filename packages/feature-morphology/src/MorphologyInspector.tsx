import React, { useState } from "react";
import {
  conjugateDerivedVerb,
  CORNELSEN_TOPIC_BY_ID,
  DERIVED_VERB_BY_ID,
  formatSyllableDisplay,
  PREFIX_BY_ID,
  VERB_ROOT_BY_ID,
  type AdjectiveEntry,
  type CornelsenTopic,
  type DerivedVerb,
  type FoundationLexeme,
  type NounEntry,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import {
  AudioIconButton,
  GenderBadge,
  InspectorSection,
  MacSegmentedControl,
  PrefixVectorGlyph,
  SatzklammerStage,
  SfIcon,
} from "@helle/ui";

export interface InspectorContextGuide {
  badge: string;
  title: string;
  summary: string;
  cornelsenRef?: string;
  bulletPoints?: readonly string[];
  linkedGrammarModule?: { id: string; label: string };
  linkedUnits?: readonly { id: string; label: string }[];
  sampleLexemes?: readonly { id: string; labelDe: string; gloss: string }[];
}

export function MorphologyInspector({
  selectedVerb,
  selectedNoun,
  selectedAdjective,
  selectedFoundation = null,
  contextGuide = null,
  locale,
  showDots,
  showVowelLength = false,
  onSelectVerb,
  onClearLexemeForGuide,
  onSelectUnit,
  onOpenGrammarModule,
  onInspectSampleLexeme,
  onOpenCornelsenTopic,
  onPlayAudio,
}: {
  selectedVerb: DerivedVerb | null;
  selectedNoun: NounEntry | null;
  selectedAdjective?: AdjectiveEntry | null;
  selectedFoundation?: FoundationLexeme | null;
  contextGuide?: InspectorContextGuide | null;
  locale: UiLocale;
  showDots: boolean;
  showVowelLength?: boolean;
  onSelectVerb?: (verbId: string) => void;
  onClearLexemeForGuide?: () => void;
  onSelectUnit?: (unitId: string) => void;
  onOpenGrammarModule?: (moduleId: string) => void;
  onInspectSampleLexeme?: (lexemeId: string) => void;
  onOpenCornelsenTopic?: (topic: CornelsenTopic) => void;
  onPlayAudio: (text: string, syllables?: string) => void;
}): React.ReactElement {
  const [clauseTab, setClauseTab] = useState<"hauptsatz" | "perfekt" | "nebensatz">("hauptsatz");
  const hasSelectedLexeme = Boolean(
    selectedVerb || selectedNoun || selectedAdjective || selectedFoundation,
  );

  if (contextGuide && !hasSelectedLexeme) {
    return (
      <div className="helle-stack-md" data-testid="inspector-context-guide">
        <div className="helle-row-between-wrap">
          <span className="helle-tag-chip">{contextGuide.badge}</span>
          {contextGuide.cornelsenRef ? (
            <span className="helle-meta-caption">{contextGuide.cornelsenRef}</span>
          ) : null}
        </div>

        <div className="helle-stack-xs">
          <strong className="helle-section-title">{contextGuide.title}</strong>
          <p className="helle-secondary-text">{contextGuide.summary}</p>
        </div>

        {contextGuide.linkedGrammarModule && onOpenGrammarModule ? (
          <button
            type="button"
            className="helle-pill-btn"
            data-primary="true"
            onClick={() => {
              const target = contextGuide.linkedGrammarModule;
              if (target) onOpenGrammarModule(target.id);
            }}
          >
            <SfIcon name="sparkles" size={13} />
            <span>{contextGuide.linkedGrammarModule.label}</span>
          </button>
        ) : null}

        {contextGuide.bulletPoints && contextGuide.bulletPoints.length > 0 ? (
          <InspectorSection title={translate(locale, "grammar.takeawaysTitle")}>
            <div className="helle-stack-xs">
              {contextGuide.bulletPoints.map((pt, idx) => (
                <div key={`${idx}-${pt.slice(0, 18)}`} className="helle-inset-well">
                  <span className="helle-secondary-text">{pt}</span>
                </div>
              ))}
            </div>
          </InspectorSection>
        ) : null}

        {contextGuide.linkedUnits && contextGuide.linkedUnits.length > 0 ? (
          <InspectorSection title={translate(locale, "inspector.context.linkedUnits")}>
            <div className="helle-stack-xs">
              {contextGuide.linkedUnits.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => onSelectUnit?.(u.id)}
                >
                  <SfIcon name="safari.compass" size={13} />
                  <span>{u.label}</span>
                </button>
              ))}
            </div>
          </InspectorSection>
        ) : null}

        {contextGuide.sampleLexemes && contextGuide.sampleLexemes.length > 0 ? (
          <InspectorSection title={translate(locale, "inspector.context.sampleVerbs")}>
            <div className="helle-stack-xs">
              {contextGuide.sampleLexemes.map((lex) => (
                <button
                  key={lex.id}
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => onInspectSampleLexeme?.(lex.id)}
                >
                  <strong lang="de">{lex.labelDe}</strong>
                  <span className="helle-meta-caption">· {lex.gloss}</span>
                </button>
              ))}
            </div>
          </InspectorSection>
        ) : null}
      </div>
    );
  }

  const backToGuideButton =
    contextGuide && onClearLexemeForGuide ? (
      <button type="button" className="helle-pill-btn" onClick={onClearLexemeForGuide}>
        <SfIcon name="arrow.counterclockwise" size={13} />
        <span>{translate(locale, "inspector.context.backToGuide")}</span>
      </button>
    ) : null;

  if (selectedFoundation && !selectedVerb && !selectedNoun && !selectedAdjective) {
    return (
      <div className="helle-stack-md">
        {backToGuideButton}
        <div className="helle-row-between">
          <span className="helle-tag-chip">
            {translate(locale, "inspector.foundationBadge", { cefr: selectedFoundation.cefr })}
          </span>
          <AudioIconButton
            germanText={selectedFoundation.exampleDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            primary
            onPlay={() => onPlayAudio(selectedFoundation.exampleDe, selectedFoundation.syllables)}
          />
        </div>

        <div className="helle-stack-xs">
          <div className="helle-german-hero" lang="de">
            {formatSyllableDisplay(selectedFoundation.german, showDots)}
          </div>
          <div className="helle-meta-caption">
            {translate(locale, "inspector.phonetics.guide")} :{" "}
            {selectedFoundation.phonetics[locale]}
          </div>
        </div>

        <InspectorSection title={translate(locale, "inspector.meaning.natural")}>
          <div className="helle-primary-meaning">{selectedFoundation.meaning[locale]}</div>
        </InspectorSection>

        <InspectorSection title={translate(locale, "inspector.l1BridgeTitle")}>
          <div className="helle-l1-bridge-box">
            <span className="helle-secondary-text">{selectedFoundation.l1Bridge[locale]}</span>
          </div>
        </InspectorSection>

        <InspectorSection title={translate(locale, "inspector.spokenTense")}>
          <div className="helle-inset-well helle-stack-xs">
            <div className="helle-row-between">
              <strong lang="de">{selectedFoundation.exampleDe}</strong>
              <AudioIconButton
                germanText={selectedFoundation.exampleDe}
                locale={locale}
                onPlay={() => onPlayAudio(selectedFoundation.exampleDe)}
              />
            </div>
            <div className="helle-secondary-text">
              {selectedFoundation.exampleTranslation[locale]}
            </div>
          </div>
        </InspectorSection>
      </div>
    );
  }

  if (selectedAdjective && !selectedVerb && !selectedNoun) {
    return (
      <div className="helle-stack-md">
        {backToGuideButton}
        <div className="helle-row-between">
          <span className="helle-tag-chip">{selectedAdjective.cefr}</span>
          <AudioIconButton
            germanText={selectedAdjective.lemma}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            primary
            onPlay={() => onPlayAudio(selectedAdjective.lemma, selectedAdjective.syllables)}
          />
        </div>

        <div className="helle-german-hero" lang="de">
          {formatSyllableDisplay(selectedAdjective.syllables, showDots)}
        </div>

        <InspectorSection title={translate(locale, "inspector.meaning.natural")}>
          <div className="helle-primary-meaning">{selectedAdjective.meaning[locale]}</div>
        </InspectorSection>

        {selectedAdjective.falseFriendAlert?.[locale] ? (
          <div className="helle-banner-warn">{selectedAdjective.falseFriendAlert[locale]}</div>
        ) : null}

        {selectedAdjective.l1Bridge ? (
          <InspectorSection title={translate(locale, "inspector.l1BridgeTitle")}>
            <div className="helle-l1-bridge-box">
              <span className="helle-secondary-text">{selectedAdjective.l1Bridge[locale]}</span>
            </div>
          </InspectorSection>
        ) : null}

        <InspectorSection title={translate(locale, "inspector.spokenTense")}>
          <div className="helle-inset-well helle-stack-xs">
            <div className="helle-row-between">
              <strong lang="de">{selectedAdjective.berlinExample.de}</strong>
              <AudioIconButton
                germanText={selectedAdjective.berlinExample.de}
                locale={locale}
                onPlay={() => onPlayAudio(selectedAdjective.berlinExample.de)}
              />
            </div>
            <div className="helle-secondary-text">
              {selectedAdjective.berlinExample.translation[locale]}
            </div>
          </div>
        </InspectorSection>
      </div>
    );
  }

  if (selectedNoun && !selectedVerb) {
    return (
      <div className="helle-stack-md">
        {backToGuideButton}
        <div className="helle-row-between">
          <GenderBadge gender={selectedNoun.gender} article={selectedNoun.article} />
          <AudioIconButton
            germanText={`${selectedNoun.article} ${selectedNoun.noun}`}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            primary
            onPlay={() =>
              onPlayAudio(`${selectedNoun.article} ${selectedNoun.noun}`, selectedNoun.syllables)
            }
          />
        </div>

        <div className="helle-german-hero" lang="de">
          {selectedNoun.article}{" "}
          {formatSyllableDisplay(selectedNoun.syllables, {
            showDots,
            showVowelLength,
            syllablesWithLength: selectedNoun.syllablesWithLength,
          })}
        </div>

        <div className="helle-secondary-text" lang="de">
          {translate(locale, "inspector.plural", { plural: selectedNoun.plural })}
        </div>

        <InspectorSection title={translate(locale, "inspector.meaning.natural")}>
          <div className="helle-primary-meaning">{selectedNoun.meaning[locale]}</div>
          <div className="helle-secondary-text">
            {selectedNoun.bricks.map((b) => `${b.segment} (${b.gloss[locale]})`).join(" + ")}
          </div>
        </InspectorSection>

        {selectedNoun.falseFriendAlert?.[locale] ? (
          <div className="helle-banner-warn">{selectedNoun.falseFriendAlert[locale]}</div>
        ) : null}

        {selectedNoun.l1Bridge ? (
          <InspectorSection title={translate(locale, "inspector.l1BridgeTitle")}>
            <div className="helle-l1-bridge-box">
              <span className="helle-secondary-text">{selectedNoun.l1Bridge[locale]}</span>
            </div>
          </InspectorSection>
        ) : null}

        <InspectorSection title={translate(locale, "inspector.spokenTense")}>
          <div className="helle-inset-well helle-stack-xs">
            <div className="helle-row-between">
              <strong lang="de">{selectedNoun.berlinExample.de}</strong>
              <AudioIconButton
                germanText={selectedNoun.berlinExample.de}
                locale={locale}
                onPlay={() => onPlayAudio(selectedNoun.berlinExample.de)}
              />
            </div>
            <div className="helle-secondary-text">
              {selectedNoun.berlinExample.translation[locale]}
            </div>
          </div>
        </InspectorSection>
      </div>
    );
  }

  if (!selectedVerb) {
    return <div className="helle-inspector-empty">{translate(locale, "inspector.empty")}</div>;
  }

  const root = VERB_ROOT_BY_ID.get(selectedVerb.rootId);
  if (!root) {
    return <div className="helle-inspector-empty">{translate(locale, "inspector.empty")}</div>;
  }
  const pfx = PREFIX_BY_ID.get(selectedVerb.prefixId);
  const cornelsen = CORNELSEN_TOPIC_BY_ID.get(selectedVerb.cornelsenTopicId);
  const twinVerb = selectedVerb.pairLexemeId
    ? DERIVED_VERB_BY_ID.get(selectedVerb.pairLexemeId)
    : undefined;

  const isSepVariant =
    selectedVerb.separability === "SEPARABLE" ||
    (selectedVerb.separability === "DUAL_STRESS" && selectedVerb.stressedSyllableIndex === 0);

  const conjRows = conjugateDerivedVerb(
    {
      root: root.root,
      ...(root.presentIch ? { presentIch: root.presentIch } : {}),
      presentDuStem: root.presentDuStem,
      presentErForm: root.presentErForm,
      praeteritumIch: selectedVerb.praeteritumRoot,
    },
    selectedVerb.prefix,
    selectedVerb.separability,
    isSepVariant,
  );

  return (
    <div className="helle-stack-md">
      {backToGuideButton}
      <div className="helle-row-between">
        <span className="helle-tag-chip">
          {selectedVerb.cefr} · {selectedVerb.auxiliary} · {selectedVerb.valency}
        </span>
        <AudioIconButton
          germanText={selectedVerb.verb}
          locale={locale}
          label={translate(locale, "inspector.listen")}
          primary
          onPlay={() => onPlayAudio(selectedVerb.verb, selectedVerb.syllables)}
        />
      </div>

      <div className="helle-stack-xs">
        <div className="helle-german-hero" lang="de">
          {formatSyllableDisplay(selectedVerb.syllables, {
            showDots,
            showVowelLength,
            syllablesWithLength: selectedVerb.syllablesWithLength,
          })}
        </div>
        <div className="helle-meta-caption">
          {translate(locale, "inspector.phonetics.guide")} : {selectedVerb.phonetics[locale]}
        </div>
        {cornelsen && onOpenCornelsenTopic ? (
          <div>
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => onOpenCornelsenTopic(cornelsen)}
            >
              <SfIcon name="book.closed" size={12} />
              <span>
                {translate(locale, "inspector.cornelsenRef", { code: cornelsen.chapterCode })}
              </span>
            </button>
          </div>
        ) : null}
      </div>

      {twinVerb && onSelectVerb ? (
        <button
          type="button"
          className="helle-pill-btn"
          onClick={() => {
            onSelectVerb(twinVerb.id);
            onPlayAudio(twinVerb.verb, twinVerb.syllables);
          }}
        >
          <SfIcon name="arrow.left.arrow.right" size={13} />
          <span>
            {translate(locale, "inspector.switchPair", {
              stress:
                twinVerb.stressedSyllableIndex === 0
                  ? translate(locale, "inspector.stressPrefix")
                  : translate(locale, "inspector.stressStem"),
            })}
          </span>
        </button>
      ) : null}

      {selectedVerb.falseFriendAlert?.[locale] ? (
        <div className="helle-banner-warn">{selectedVerb.falseFriendAlert[locale]}</div>
      ) : null}

      <InspectorSection title={translate(locale, "inspector.l1BridgeTitle")}>
        <div className="helle-l1-bridge-box">
          <span className="helle-secondary-text">{selectedVerb.l1Bridge[locale]}</span>
        </div>
        <div className="helle-inspector-section-title">
          {translate(locale, "inspector.l1PhoneticsTitle")}
        </div>
        <div className="helle-secondary-text">{selectedVerb.l1PhoneticsTip[locale]}</div>
      </InspectorSection>

      <InspectorSection title={translate(locale, "inspector.meaning.natural")}>
        <div className="helle-primary-meaning">{selectedVerb.natural[locale]}</div>
        <div className="helle-inspector-section-title">
          {translate(locale, "inspector.meaning.literal")}
        </div>
        <div className="helle-secondary-text">{selectedVerb.literal[locale]}</div>
        {pfx ? (
          <div className="helle-inset-well helle-row-wrap">
            <PrefixVectorGlyph svgPath={pfx.svgPath} size={22} />
            <span className="helle-secondary-text">
              <strong lang="de">{pfx.prefix}</strong> : {pfx.spatialVector[locale]}
            </span>
          </div>
        ) : null}
      </InspectorSection>

      <InspectorSection title={translate(locale, "inspector.satzklammer")}>
        <MacSegmentedControl
          fullWidth
          ariaLabel={translate(locale, "inspector.satzklammer")}
          value={clauseTab}
          options={[
            { value: "hauptsatz", label: translate(locale, "inspector.clause.hauptsatz") },
            { value: "perfekt", label: translate(locale, "inspector.clause.perfekt") },
            { value: "nebensatz", label: translate(locale, "inspector.clause.nebensatz") },
          ]}
          onChange={setClauseTab}
        />

        <SatzklammerStage
          clause={selectedVerb.clauses[clauseTab]}
          clauseKind={clauseTab}
          separability={selectedVerb.separability}
          prefixRaw={selectedVerb.prefix}
          stressedSyllableIndex={selectedVerb.stressedSyllableIndex}
          locale={locale}
          onPlayAudio={(txt) => onPlayAudio(txt)}
        />
      </InspectorSection>

      <InspectorSection title={translate(locale, "inspector.conjugation")}>
        <div className="helle-conj-grid-head">
          <span>{translate(locale, "inspector.conjugation.col.person")}</span>
          <span>{translate(locale, "inspector.conjugation.col.praesens")}</span>
          <span>{translate(locale, "inspector.conjugation.col.praeteritum")}</span>
        </div>
        {conjRows.map((row) => (
          <div key={row.person} className="helle-conj-grid-row">
            <span className="helle-meta-caption">{row.person}</span>
            <span lang="de" className={row.hasStemMutation ? "helle-conj-mutated" : undefined}>
              {row.praesensForm}
            </span>
            <span lang="de" className="helle-secondary-text">
              {row.praeteritumForm}
            </span>
          </div>
        ))}
        <div className="helle-secondary-text">{selectedVerb.spokenRegisterNote[locale]}</div>
      </InspectorSection>
    </div>
  );
}
