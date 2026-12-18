import React from "react";
import { BerlinWorkspace } from "@helle/feature-berlin";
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
            locale={locale}
            showDots={settings.showSyllableDots}
            showVowelLength={settings.showVowelLength}
            onSelectVerb={ctl.selectVerb}
            onPlayAudio={ctl.playGerman}
          />
        }
      >
        {ctl.activeStrand === STRAND_IDS.MORPHOLOGY ? (
          <MorphologyWorkspace
            activeView={ctl.morphView}
            activeCategoryId={ctl.activeCategoryId}
            activeCefr={settings.activeCefrFilter}
            activeCornelsenTopicId={settings.activeCornelsenTopicId}
            selectedRootId={ctl.selectedRootId}
            selectedVerbId={ctl.selectedVerbId}
            selectedNounId={ctl.selectedNounId}
            selectedAdjectiveId={ctl.selectedAdjectiveId}
            locale={locale}
            showDots={settings.showSyllableDots}
            showVowelLength={settings.showVowelLength}
            zoomStep={ctl.zoomStep}
            coverage={ctl.coverage}
            onChangeZoom={ctl.setZoomStep}
            onSelectRoot={ctl.selectRoot}
            onSelectVerb={ctl.selectVerb}
            onSelectNoun={ctl.selectNoun}
            onSelectAdjective={ctl.selectAdjective}
            onPlayAudio={ctl.playGerman}
          />
        ) : ctl.activeStrand === STRAND_IDS.BERLIN ? (
          <BerlinWorkspace
            locale={locale}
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
          <SettingsWorkspace
            settings={settings}
            limits={ctl.limits}
            hasKeychainKey={ctl.hasKeychainKey}
            apkgSummaryText={ctl.apkgSummaryText}
            onUpdate={ctl.updateSettings}
            onSaveKeychainKey={ctl.handleSaveKeychainKey}
            onClearKeychainKey={ctl.handleClearKeychainKey}
            onImportApkgBytes={ctl.importApkgBytes}
            onExportCsv={ctl.exportCsv}
            onExportAnki={ctl.exportAnki}
            onOpenVoicePrefs={ctl.openVoicePrefs}
            onClose={ctl.closeSettingsStrand}
          />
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
