import React from "react";
import { BerlinWorkspace } from "@helle/feature-berlin";
import { CourseWorkspace, GrammarTheoryWorkspace } from "@helle/feature-course";
import { FluencyWorkspace } from "@helle/feature-fluency";
import {
  CasesSpaceView,
  CornelsenCompanionView,
  MorphologyInspector,
  MorphologyWorkspace,
  NounsKompositaView,
} from "@helle/feature-morphology";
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
        inspectorContent={<MorphologyInspector {...ctl.inspectorProps} />}
      >
        {ctl.activeStrand === STRAND_IDS.COURSE ? (
          <CourseWorkspace
            activeUnitId={settings.activeUnitId}
            completedUnitIds={settings.completedUnitIds}
            sidebarOpen={ctl.sidebarOpen}
            selectedLexemeId={ctl.activeLexemeId}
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
            sidebarOpen={ctl.sidebarOpen}
            locale={locale}
            onSelectModule={ctl.selectGrammarModule}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.MORPHOLOGY ? (
          <MorphologyWorkspace {...ctl.morphologyProps} />
        ) : ctl.activeStrand === STRAND_IDS.NOUNS ? (
          <NounsKompositaView {...ctl.nounsProps} />
        ) : ctl.activeStrand === STRAND_IDS.CASES ? (
          <CasesSpaceView {...ctl.casesProps} />
        ) : ctl.activeStrand === STRAND_IDS.CORNELSEN ? (
          <CornelsenCompanionView {...ctl.cornelsenProps} />
        ) : ctl.activeStrand === STRAND_IDS.BERLIN ? (
          <BerlinWorkspace
            locale={locale}
            zeroTranslationMode={settings.zeroTranslationMode}
            activeCefr={settings.activeCefrFilter}
            activeCornelsenTopicId="ALL"
            knownLexemeIds={ctl.knownIds}
            aiMode={settings.aiMode}
            onInspectLexeme={ctl.focusLexemeInInspectorOnly}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.PRACTICE ? (
          <PracticeWorkspace
            locale={locale}
            calibrationCompleted={settings.calibrationCompleted}
            zeroTranslationMode={settings.zeroTranslationMode}
            activeCefr={settings.activeCefrFilter}
            activeCornelsenTopicId="ALL"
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
            activeCefr="ALL"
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
