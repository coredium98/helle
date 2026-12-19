import React, { lazy, Suspense } from "react";
import { STRAND_IDS } from "@helle/i18n";
import { useHelleWorkspaceController } from "@helle/platform";
import { HelleWindowShell, QuickJumpSpotlight, SettingsWorkspace } from "@helle/ui";

const CourseWorkspace = lazy(() =>
  import("@helle/feature-course").then((m) => ({ default: m.CourseWorkspace })),
);
const GrammarTheoryWorkspace = lazy(() =>
  import("@helle/feature-course").then((m) => ({ default: m.GrammarTheoryWorkspace })),
);
const MorphologyInspector = lazy(() =>
  import("@helle/feature-morphology").then((m) => ({ default: m.MorphologyInspector })),
);
const MorphologyWorkspace = lazy(() =>
  import("@helle/feature-morphology").then((m) => ({ default: m.MorphologyWorkspace })),
);
const NounsKompositaView = lazy(() =>
  import("@helle/feature-morphology").then((m) => ({ default: m.NounsKompositaView })),
);
const CasesSpaceView = lazy(() =>
  import("@helle/feature-morphology").then((m) => ({ default: m.CasesSpaceView })),
);
const CornelsenCompanionView = lazy(() =>
  import("@helle/feature-morphology").then((m) => ({ default: m.CornelsenCompanionView })),
);
const BerlinWorkspace = lazy(() =>
  import("@helle/feature-berlin").then((m) => ({ default: m.BerlinWorkspace })),
);
const PracticeWorkspace = lazy(() =>
  import("@helle/feature-practice").then((m) => ({ default: m.PracticeWorkspace })),
);
const FluencyWorkspace = lazy(() =>
  import("@helle/feature-fluency").then((m) => ({ default: m.FluencyWorkspace })),
);

export function App(): React.ReactElement {
  const ctl = useHelleWorkspaceController();
  const { settings, locale } = ctl;

  return (
    <>
      <HelleWindowShell
        {...ctl.shellProps}
        inspectorContent={
          <Suspense fallback={null}>
            <MorphologyInspector {...ctl.inspectorProps} />
          </Suspense>
        }
      >
        <Suspense fallback={null}>
          {ctl.activeStrand === STRAND_IDS.COURSE ? (
            <CourseWorkspace {...ctl.courseProps} />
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
          ) : (
            <FluencyWorkspace
              locale={locale}
              audioSpeed={settings.audioSpeed}
              activeCefr="ALL"
              cards={ctl.snapshot.cards}
            />
          )}
        </Suspense>
      </HelleWindowShell>
      {ctl.settingsOpen ? <SettingsWorkspace {...ctl.settingsProps} /> : null}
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
