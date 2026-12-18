import React from "react";
import { BerlinWorkspace } from "@helle/feature-berlin";
import { CourseWorkspace, GrammarTheoryWorkspace } from "@helle/feature-course";
import { FluencyWorkspace } from "@helle/feature-fluency";
import { MorphologyInspector, MorphologyWorkspace } from "@helle/feature-morphology";
import { PracticeWorkspace } from "@helle/feature-practice";
import { STRAND_IDS } from "@helle/i18n";
import { useHelleWorkspaceController } from "@helle/platform";
import { HelleWindowShell, QuickJumpSpotlight, SettingsWorkspace } from "@helle/ui";

export function App(): React.ReactElement {
  const ctl = useHelleWorkspaceController();
  const { settings, locale } = ctl;

  return (
    <>
      <HelleWindowShell
        {...ctl.shellProps}
        inspectorContent={
          <MorphologyInspector
            selectedVerb={ctl.selectedVerb}
            selectedNoun={ctl.selectedNoun}
            selectedAdjective={ctl.selectedAdjective}
            selectedFoundation={ctl.selectedFoundation}
            locale={locale}
            showDots={settings.showSyllableDots}
            showVowelLength={settings.showVowelLength}
            onSelectVerb={ctl.selectVerb}
            onPlayAudio={ctl.playGerman}
          />
        }
      >
        {ctl.activeStrand === STRAND_IDS.COURSE ? (
          <CourseWorkspace
            activeUnitId={settings.activeUnitId}
            completedUnitIds={settings.completedUnitIds}
            showDots={settings.showSyllableDots}
            zeroTranslationMode={settings.zeroTranslationMode}
            locale={locale}
            onSelectUnit={ctl.selectUnit}
            onCompleteUnit={ctl.completeUnit}
            onToggleZeroTranslation={ctl.toggleZeroTranslation}
            onOpenGrammarModule={ctl.selectGrammarModule}
            onOpenRootInTree={ctl.openRootInTree}
            onInspectLexeme={ctl.focusLexemeInInspectorOnly}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.GRAMMAR ? (
          <GrammarTheoryWorkspace
            activeModuleId={settings.activeGrammarModuleId}
            locale={locale}
            onSelectModule={ctl.selectGrammarModule}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.MORPHOLOGY ? (
          <MorphologyWorkspace {...ctl.morphologyProps} />
        ) : ctl.activeStrand === STRAND_IDS.BERLIN ? (
          <BerlinWorkspace
            locale={locale}
            zeroTranslationMode={settings.zeroTranslationMode}
            activeCefr={settings.activeCefrFilter}
            activeCornelsenTopicId={settings.activeCornelsenTopicId}
            knownLexemeIds={ctl.knownIds}
            aiMode={settings.aiMode}
            onInspectLexeme={ctl.inspectLexemeById}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.PRACTICE ? (
          <PracticeWorkspace
            locale={locale}
            calibrationCompleted={settings.calibrationCompleted}
            zeroTranslationMode={settings.zeroTranslationMode}
            activeCefr={settings.activeCefrFilter}
            activeCornelsenTopicId={settings.activeCornelsenTopicId}
            cards={ctl.snapshot.cards}
            confusions={ctl.snapshot.confusions}
            onCompleteCalibration={ctl.completeCalibration}
            onReopenCalibration={ctl.reopenCalibration}
            onGradeCard={ctl.gradeCard}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.SETTINGS ? (
          <SettingsWorkspace {...ctl.settingsProps} />
        ) : (
          <FluencyWorkspace
            locale={locale}
            audioSpeed={settings.audioSpeed}
            activeCefr={settings.activeCefrFilter}
            cards={ctl.snapshot.cards}
          />
        )}
      </HelleWindowShell>
      {ctl.spotlightOpen ? (
        <QuickJumpSpotlight
          locale={locale}
          onClose={() => ctl.setSpotlightOpen(false)}
          onSelectResult={ctl.handleSpotlightResult}
        />
      ) : null}
    </>
  );
}
