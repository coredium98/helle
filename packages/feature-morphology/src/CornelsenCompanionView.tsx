import React from "react";
import {
  ALL_DERIVED_VERBS,
  BERLIN_DIALOGUES,
  CORNELSEN_TOPICS,
  formatSyllableDisplay,
  GRAMMAR_THEORY_MODULES,
  type CornelsenTopic,
} from "@helle/corpus";
import { translate, type CornelsenVolumeFilter, type UiLocale } from "@helle/i18n";
import { AudioIconButton, SfIcon } from "@helle/ui";

export function CornelsenCompanionView({
  volumeFilter,
  focusedTopicId,
  selectedVerbId,
  showDots,
  locale,
  onSelectTopic,
  onInspectVerb,
  onOpenGrammarModule,
  onExploreTarget,
  onPlayAudio,
}: {
  volumeFilter: CornelsenVolumeFilter;
  focusedTopicId: string | null;
  selectedVerbId: string | null;
  showDots: boolean;
  locale: UiLocale;
  onSelectTopic: (topicId: string) => void;
  onInspectVerb: (verbId: string) => void;
  onOpenGrammarModule: (moduleId: string) => void;
  onExploreTarget: (topic: CornelsenTopic) => void;
  onPlayAudio: (germanText: string, syllables?: string) => void;
}): React.ReactElement {
  const visibleTopics = CORNELSEN_TOPICS.filter(
    (t) => volumeFilter === "ALL" || t.volume === volumeFilter,
  );

  return (
    <div className="helle-stack-lg" data-testid="cornelsen-companion-workspace">
      <div>
        <h1 className="helle-page-title">{translate(locale, "cornelsen.page.title")}</h1>
        <p className="helle-subtitle">{translate(locale, "cornelsen.page.subtitle")}</p>
      </div>

      <div className="helle-stack-md">
        {visibleTopics.map((topic) => {
          const isFocused = focusedTopicId === topic.id;
          const linkedModule = GRAMMAR_THEORY_MODULES.find((m) =>
            m.linkedCornelsenTopicIds.includes(topic.id),
          );
          const linkedVerbs = ALL_DERIVED_VERBS.filter(
            (v) => v.cornelsenTopicId === topic.id,
          ).slice(0, 8);
          const linkedDialogues = BERLIN_DIALOGUES.filter((d) => d.cornelsenTopicId === topic.id);

          return (
            <article
              key={topic.id}
              className="helle-card helle-stack-sm"
              data-selected={isFocused ? "true" : undefined}
              onClick={() => onSelectTopic(topic.id)}
            >
              <div className="helle-row-between-wrap">
                <div className="helle-row-wrap">
                  <span className="helle-tag-chip">{topic.chapterCode}</span>
                  <span className="helle-meta-caption">{topic.cefr}</span>
                </div>
                <button
                  type="button"
                  className="helle-pill-btn"
                  data-primary="true"
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onExploreTarget(topic);
                  }}
                >
                  <span>{translate(locale, `cornelsen.openTarget.${topic.targetView}`)}</span>
                  <SfIcon name="arrow.right" size={13} />
                </button>
              </div>

              <div className="helle-stack-xs">
                <strong className="helle-german-title" lang="de">
                  {topic.titleDe}
                </strong>
                <div className="helle-primary-meaning">{topic.label[locale]}</div>
              </div>

              {linkedModule ? (
                <div className="helle-row-wrap">
                  <button
                    type="button"
                    className="helle-pill-btn"
                    onClick={(ev) => {
                      ev.stopPropagation();
                      onOpenGrammarModule(linkedModule.id);
                    }}
                  >
                    <SfIcon name="sparkles" size={13} />
                    <span>
                      {translate(locale, "cornelsen.openGrammar", {
                        title: linkedModule.title[locale],
                      })}
                    </span>
                  </button>
                </div>
              ) : null}

              {linkedVerbs.length > 0 ? (
                <div className="helle-stack-xs">
                  <span className="helle-meta-caption">
                    {translate(locale, "cornelsen.linkedVerbs")}
                  </span>
                  <div className="helle-row-wrap" lang="de">
                    {linkedVerbs.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        className="helle-pill-btn"
                        data-primary={selectedVerbId === v.id ? "true" : undefined}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          onInspectVerb(v.id);
                          onPlayAudio(v.verb, v.syllables);
                        }}
                      >
                        <span>{formatSyllableDisplay(v.syllables, showDots)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {linkedDialogues.length > 0 ? (
                <div className="helle-stack-xs">
                  <span className="helle-meta-caption">
                    {translate(locale, "cornelsen.linkedDialogues")}
                  </span>
                  <div className="helle-stack-xs">
                    {linkedDialogues.map((dlg) => {
                      const firstLine = dlg.lines[0];
                      return (
                        <div key={dlg.id} className="helle-inset-well helle-row-between-wrap">
                          <div className="helle-stack-xs">
                            <strong>
                              {dlg.cefr} · {dlg.title[locale]}
                            </strong>
                            {firstLine ? (
                              <span className="helle-secondary-text" lang="de">
                                {firstLine.clearDe}
                              </span>
                            ) : null}
                          </div>
                          {firstLine ? (
                            <AudioIconButton
                              germanText={firstLine.clearDe}
                              locale={locale}
                              onPlay={() => onPlayAudio(firstLine.clearDe)}
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
