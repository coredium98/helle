import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ADJECTIVE_BY_ID,
  CORNELSEN_TOPIC_BY_ID,
  COURSE_UNIT_BY_ID,
  DEFAULT_CORPUS_SELECTION,
  DERIVED_VERB_BY_ID,
  FOUNDATION_BY_ID,
  GRAMMAR_THEORY_MODULES,
  LEXEME_KIND_BY_ID,
  NOUN_BY_ID,
  VERB_ROOT_BY_ID,
  VERB_ROOTS,
  type CornelsenTopic,
  type CorpusSearchResult,
} from "@helle/corpus";
import {
  createBrowserOrNativeDriver,
  createDefaultSnapshot,
  exportCorpusAndProgressToAnkiTsv,
  exportCorpusAndProgressToCsv,
  SETTINGS_LIMITS,
  type HelleDatabaseSnapshot,
  type LearnerSettings,
} from "@helle/db";
import {
  HELLE_APP_VERSION,
  HELLE_RELEASES_URL,
  LOCALE_BCP47,
  MORPHOLOGY_VIEWS,
  NATIVE_MENU_COMMANDS,
  STRAND_IDS,
  translate,
  UPDATE_STATUS_CODES,
  type MorphologyViewId,
  type NativeMenuCommand,
  type StrandId,
} from "@helle/i18n";
import { inspectAndValidateApkgArchive } from "@helle/importer-apkg";
import {
  computeBerlinCoverage,
  createInitialFsrsRecord,
  recordConfusionEvent,
  reviewFsrsRecord,
  seedCalibrationPriors,
} from "@helle/learning-engine";
import {
  checkForHelleUpdate,
  clearKeychainApiKey,
  detectGermanVoiceStatus,
  downloadTextFile,
  isNativeMacHost,
  openExternalReleaseUrl,
  openMacVoiceSettings,
  saveKeychainApiKey,
  speakGermanWithSyllables,
  syncNativeWindowChrome,
  triggerNativeWindowDrag,
  type HelleUpdateReport,
} from "./index";

export type TreeCanvasZoomStep = 90 | 100 | 115;
const KNOWN_STABILITY_THRESHOLD_DAYS = 3;

export function useHelleWorkspaceController() {
  const driver = useMemo(() => createBrowserOrNativeDriver(), []);
  const [snapshot, setSnapshot] = useState<HelleDatabaseSnapshot>(
    () => driver.load() ?? createDefaultSnapshot(),
  );
  const [activeStrand, setActiveStrand] = useState<StrandId>(STRAND_IDS.COURSE);
  const [morphView, setMorphView] = useState<MorphologyViewId>(MORPHOLOGY_VIEWS.TREE);
  const [activeCategoryId, setActiveCategoryId] = useState<string | "ALL">("ALL");
  const [selectedRootId, setSelectedRootId] = useState<string>(DEFAULT_CORPUS_SELECTION.ROOT_ID);
  const [selectedVerbId, setSelectedVerbId] = useState<string | null>(null);
  const [selectedNounId, setSelectedNounId] = useState<string | null>(null);
  const [selectedAdjectiveId, setSelectedAdjectiveId] = useState<string | null>(null);
  const [selectedFoundationId, setSelectedFoundationId] = useState<string | null>(
    "fnd_surv_greetings",
  );
  const [zoomStep, setZoomStep] = useState<TreeCanvasZoomStep>(100);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [hasKeychainKey, setHasKeychainKey] = useState(
    () => detectGermanVoiceStatus().hasKeychainApiKey,
  );
  const [apkgSummaryText, setApkgSummaryText] = useState<string | null>(null);
  const [updateReport, setUpdateReport] = useState<HelleUpdateReport>({
    status: UPDATE_STATUS_CODES.IDLE,
    currentVersion: HELLE_APP_VERSION,
    latestVersion: HELLE_APP_VERSION,
    releaseUrl: HELLE_RELEASES_URL,
  });

  const lastLearningStrandRef = useRef<StrandId>(STRAND_IDS.COURSE);
  const canvasRef = useRef<HTMLElement | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);
  const updateAbortRef = useRef<AbortController | null>(null);
  const hasAutoCheckedRef = useRef(false);

  const { settings } = snapshot;
  const locale = settings.uiLocale;
  const nativeHost = useMemo(() => isNativeMacHost(), []);

  useEffect(() => {
    driver.save(snapshot);
  }, [driver, snapshot]);

  useEffect(() => {
    const flushNow = (): void => driver.flush();
    window.addEventListener("pagehide", flushNow);
    const onVisibility = (): void => {
      if (document.visibilityState === "hidden") driver.flush();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", flushNow);
      document.removeEventListener("visibilitychange", onVisibility);
      stopAudioRef.current?.();
      updateAbortRef.current?.abort();
    };
  }, [driver]);

  const triggerUpdateCheck = useCallback(async (): Promise<void> => {
    updateAbortRef.current?.abort();
    const controller = new AbortController();
    updateAbortRef.current = controller;
    setUpdateReport((prev) => ({ ...prev, status: UPDATE_STATUS_CODES.CHECKING }));
    const result = await checkForHelleUpdate({ signal: controller.signal });
    if (!controller.signal.aborted) {
      setUpdateReport(result);
    }
  }, []);

  useEffect(() => {
    if (!settings.autoCheckUpdates || hasAutoCheckedRef.current) return;
    hasAutoCheckedRef.current = true;
    void triggerUpdateCheck();
  }, [settings.autoCheckUpdates, triggerUpdateCheck]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", settings.theme);
    root.style.setProperty("--helle-glass-alpha", String(settings.glassOpacityPercent / 100));
    root.style.setProperty("--german-font-floor", `${settings.germanFontFloorPx}px`);
    root.lang = LOCALE_BCP47[settings.uiLocale];
    syncNativeWindowChrome({ theme: settings.theme, locale: settings.uiLocale });
  }, [settings.theme, settings.glassOpacityPercent, settings.germanFontFloorPx, settings.uiLocale]);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.scrollTop = 0;
    }
  }, [activeStrand, morphView]);

  const updateSettings = useCallback((patch: Partial<LearnerSettings>) => {
    setSnapshot((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const playGerman = useCallback(
    (text: string, syllables?: string) => {
      stopAudioRef.current?.();
      const segs = (syllables ?? text).split(/[·\s]+/).filter(Boolean);
      stopAudioRef.current = speakGermanWithSyllables(text, segs, settings.audioSpeed);
    },
    [settings.audioSpeed],
  );

  const playActiveSelection = useCallback(() => {
    if (selectedFoundationId) {
      const fnd = FOUNDATION_BY_ID.get(selectedFoundationId);
      if (fnd) {
        playGerman(fnd.exampleDe, fnd.syllables);
        return;
      }
    }
    if (selectedVerbId) {
      const verb = DERIVED_VERB_BY_ID.get(selectedVerbId);
      if (verb) {
        playGerman(verb.verb, verb.syllables);
        return;
      }
    }
    if (selectedNounId) {
      const noun = NOUN_BY_ID.get(selectedNounId);
      if (noun) {
        playGerman(`${noun.article} ${noun.noun}`, noun.syllables);
        return;
      }
    }
    if (selectedAdjectiveId) {
      const adj = ADJECTIVE_BY_ID.get(selectedAdjectiveId);
      if (adj) {
        playGerman(adj.lemma, adj.syllables);
        return;
      }
    }
    const root = VERB_ROOT_BY_ID.get(selectedRootId);
    if (root) playGerman(root.root, root.syllables);
  }, [
    playGerman,
    selectedAdjectiveId,
    selectedFoundationId,
    selectedNounId,
    selectedRootId,
    selectedVerbId,
  ]);

  const selectRoot = useCallback((rootId: string) => {
    setSelectedRootId(rootId);
    const root = VERB_ROOT_BY_ID.get(rootId);
    setSelectedVerbId(root?.derivatives[0]?.id ?? null);
    setSelectedNounId(null);
    setSelectedAdjectiveId(null);
    setSelectedFoundationId(null);
  }, []);

  const selectVerb = useCallback((verbId: string) => {
    const verb = DERIVED_VERB_BY_ID.get(verbId);
    if (verb) {
      setSelectedRootId(verb.rootId);
    }
    setSelectedVerbId(verbId);
    setSelectedNounId(null);
    setSelectedAdjectiveId(null);
    setSelectedFoundationId(null);
    setInspectorOpen(true);
  }, []);

  const selectNoun = useCallback((nounId: string) => {
    setSelectedNounId(nounId);
    setSelectedVerbId(null);
    setSelectedAdjectiveId(null);
    setSelectedFoundationId(null);
    setInspectorOpen(true);
  }, []);

  const selectAdjective = useCallback((adjId: string) => {
    setSelectedAdjectiveId(adjId);
    setSelectedVerbId(null);
    setSelectedNounId(null);
    setSelectedFoundationId(null);
    setInspectorOpen(true);
  }, []);

  const selectFoundation = useCallback((fndId: string) => {
    setSelectedFoundationId(fndId);
    setSelectedVerbId(null);
    setSelectedNounId(null);
    setSelectedAdjectiveId(null);
    setInspectorOpen(true);
  }, []);

  const focusLexemeInInspectorOnly = useCallback(
    (lexemeId: string) => {
      const kind = LEXEME_KIND_BY_ID.get(lexemeId);
      if (kind === "FOUNDATION") selectFoundation(lexemeId);
      else if (kind === "VERB") selectVerb(lexemeId);
      else if (kind === "NOUN") selectNoun(lexemeId);
      else if (kind === "ADJECTIVE") selectAdjective(lexemeId);
    },
    [selectAdjective, selectFoundation, selectNoun, selectVerb],
  );

  const selectUnit = useCallback(
    (unitId: string) => {
      updateSettings({ activeUnitId: unitId });
      setActiveStrand(STRAND_IDS.COURSE);
      lastLearningStrandRef.current = STRAND_IDS.COURSE;
      const unit = COURSE_UNIT_BY_ID.get(unitId);
      const firstId = unit?.essentialLexemeIds[0];
      if (firstId) {
        focusLexemeInInspectorOnly(firstId);
      }
    },
    [focusLexemeInInspectorOnly, updateSettings],
  );

  const selectGrammarModule = useCallback(
    (moduleId: string) => {
      updateSettings({ activeGrammarModuleId: moduleId });
      setActiveStrand(STRAND_IDS.GRAMMAR);
      lastLearningStrandRef.current = STRAND_IDS.GRAMMAR;
    },
    [updateSettings],
  );

  const openRootInTree = useCallback(
    (rootId: string) => {
      selectRoot(rootId);
      setMorphView(MORPHOLOGY_VIEWS.TREE);
      setActiveStrand(STRAND_IDS.MORPHOLOGY);
      lastLearningStrandRef.current = STRAND_IDS.MORPHOLOGY;
    },
    [selectRoot],
  );

  const completeUnit = useCallback(
    (unitId: string, nextUnitId?: string) => {
      const unit = COURSE_UNIT_BY_ID.get(unitId);
      setSnapshot((prev) => {
        const done = prev.settings.completedUnitIds.includes(unitId)
          ? prev.settings.completedUnitIds
          : [...prev.settings.completedUnitIds, unitId];
        const nextCards = { ...prev.cards };
        if (unit) {
          for (const lexId of unit.essentialLexemeIds) {
            const existing = nextCards[lexId] ?? createInitialFsrsRecord(lexId);
            if (existing.reps === 0) {
              nextCards[lexId] = reviewFsrsRecord(existing, 3, 2400, 14);
            }
          }
        }
        return {
          ...prev,
          cards: nextCards,
          settings: {
            ...prev.settings,
            completedUnitIds: done,
            activeUnitId: nextUnitId ?? prev.settings.activeUnitId,
          },
        };
      });
      if (nextUnitId) {
        const nextUnit = COURSE_UNIT_BY_ID.get(nextUnitId);
        const firstId = nextUnit?.essentialLexemeIds[0];
        if (firstId) {
          focusLexemeInInspectorOnly(firstId);
        }
      }
    },
    [focusLexemeInInspectorOnly],
  );

  const selectCornelsen = useCallback(
    (topic: CornelsenTopic | null) => {
      if (!topic) {
        updateSettings({ activeCornelsenTopicId: "ALL" });
        return;
      }
      if (activeStrand === STRAND_IDS.GRAMMAR) {
        const linkedMod = GRAMMAR_THEORY_MODULES.find((m) =>
          m.linkedCornelsenTopicIds.includes(topic.id),
        );
        if (linkedMod) {
          updateSettings({
            activeCornelsenTopicId: topic.id,
            activeGrammarModuleId: linkedMod.id,
          });
          return;
        }
      }
      updateSettings({ activeCornelsenTopicId: topic.id });
      setActiveCategoryId("ALL");
      setActiveStrand(STRAND_IDS.MORPHOLOGY);
      if (topic.targetView === "NOUNS") {
        setMorphView(MORPHOLOGY_VIEWS.NOUNS);
      } else if (topic.targetView === "CASES") {
        setMorphView(MORPHOLOGY_VIEWS.CASES);
      } else {
        setMorphView(MORPHOLOGY_VIEWS.TREE);
        const matchingRoot = VERB_ROOTS.find((r) =>
          r.derivatives.some((d) => d.cornelsenTopicId === topic.id),
        );
        if (matchingRoot) {
          selectRoot(matchingRoot.id);
        }
      }
    },
    [activeStrand, selectRoot, updateSettings],
  );

  const inspectLexemeById = useCallback(
    (lexemeId: string) => {
      const kind = LEXEME_KIND_BY_ID.get(lexemeId);
      if (kind === "FOUNDATION") {
        selectFoundation(lexemeId);
        return;
      }
      setActiveStrand(STRAND_IDS.MORPHOLOGY);
      if (kind === "NOUN") {
        setMorphView(MORPHOLOGY_VIEWS.NOUNS);
        selectNoun(lexemeId);
      } else if (kind === "ADJECTIVE") {
        setMorphView(MORPHOLOGY_VIEWS.NOUNS);
        selectAdjective(lexemeId);
      } else if (kind === "VERB") {
        setMorphView(MORPHOLOGY_VIEWS.TREE);
        selectVerb(lexemeId);
      }
    },
    [selectAdjective, selectFoundation, selectNoun, selectVerb],
  );

  const handleSpotlightResult = useCallback(
    (hit: CorpusSearchResult) => {
      if (hit.kind === "UNIT") {
        selectUnit(hit.id);
        return;
      }
      if (hit.kind === "GRAMMAR") {
        selectGrammarModule(hit.id);
        return;
      }
      if (hit.kind === "FOUNDATION") {
        selectFoundation(hit.id);
        return;
      }
      if (hit.kind === "CORNELSEN") {
        const topic = CORNELSEN_TOPIC_BY_ID.get(hit.id) ?? null;
        selectCornelsen(topic);
        return;
      }
      inspectLexemeById(hit.id);
    },
    [inspectLexemeById, selectCornelsen, selectFoundation, selectGrammarModule, selectUnit],
  );

  const selectCategory = useCallback(
    (categoryId: string | "ALL", firstRootId?: string) => {
      setActiveCategoryId(categoryId);
      updateSettings({ activeCornelsenTopicId: "ALL" });
      setActiveStrand(STRAND_IDS.MORPHOLOGY);
      if (morphView === MORPHOLOGY_VIEWS.NOUNS || morphView === MORPHOLOGY_VIEWS.CASES) {
        setMorphView(MORPHOLOGY_VIEWS.TREE);
      }
      if (firstRootId) {
        selectRoot(firstRootId);
      }
    },
    [morphView, selectRoot, updateSettings],
  );

  const completeCalibration = useCallback((knownLexemeIds: string[]) => {
    const seeded = seedCalibrationPriors(knownLexemeIds);
    const nextCards = Object.fromEntries(seeded.map((c) => [c.lexemeId, c]));
    setSnapshot((prev) => ({
      ...prev,
      cards: { ...prev.cards, ...nextCards },
      settings: { ...prev.settings, calibrationCompleted: true },
    }));
  }, []);

  const gradeCard = useCallback(
    (
      lexemeId: string,
      grade: 1 | 2 | 3 | 4,
      latencyMs: number,
      targetCharCount: number,
      wrongUserInput?: string,
    ) => {
      setSnapshot((prev) => {
        const existing = prev.cards[lexemeId] ?? createInitialFsrsRecord(lexemeId);
        const updated = reviewFsrsRecord(existing, grade, latencyMs, targetCharCount);
        const nextConfusions =
          grade === 1
            ? recordConfusionEvent(prev.confusions, lexemeId, wrongUserInput)
            : prev.confusions;
        return {
          ...prev,
          cards: { ...prev.cards, [lexemeId]: updated },
          confusions: nextConfusions,
        };
      });
    },
    [],
  );

  const exportCsv = useCallback(() => {
    const csv = exportCorpusAndProgressToCsv(snapshot);
    downloadTextFile("helle-berlin-progress.csv", "text/csv;charset=utf-8", csv);
  }, [snapshot]);

  const exportAnki = useCallback(() => {
    const tsv = exportCorpusAndProgressToAnkiTsv(snapshot, locale);
    downloadTextFile("helle-anki-export.tsv", "text/tab-separated-values;charset=utf-8", tsv);
  }, [locale, snapshot]);

  const importApkgBytes = useCallback(
    (bytes: Uint8Array) => {
      const report = inspectAndValidateApkgArchive(bytes);
      setApkgSummaryText(
        translate(locale, "settings.apkg.summary", {
          accepted: report.acceptedCards.length,
          audioCount: report.audioAssets.length,
          rejected: report.rejectedGenderCards.length,
        }),
      );
    },
    [locale],
  );

  const handleSaveKeychainKey = useCallback((apiKey: string) => {
    if (saveKeychainApiKey(apiKey)) {
      setHasKeychainKey(true);
    }
  }, []);

  const handleClearKeychainKey = useCallback(() => {
    clearKeychainApiKey();
    setHasKeychainKey(false);
  }, []);

  const stepZoom = useCallback((dir: "in" | "out" | "reset") => {
    setZoomStep((prev) => {
      if (dir === "reset") return 100;
      if (dir === "in") return prev === 90 ? 100 : 115;
      return prev === 115 ? 100 : 90;
    });
  }, []);

  const selectStrand = useCallback(
    (next: StrandId) => {
      if (
        next === STRAND_IDS.MORPHOLOGY &&
        !selectedVerbId &&
        !selectedNounId &&
        !selectedAdjectiveId
      ) {
        const root = VERB_ROOT_BY_ID.get(selectedRootId);
        setSelectedVerbId(root?.derivatives[0]?.id ?? DEFAULT_CORPUS_SELECTION.VERB_ID);
        setSelectedFoundationId(null);
      }
      setActiveStrand((prev) => {
        if (prev !== STRAND_IDS.SETTINGS) {
          lastLearningStrandRef.current = prev;
        }
        return next;
      });
    },
    [selectedAdjectiveId, selectedNounId, selectedRootId, selectedVerbId],
  );

  const toggleSettingsStrand = useCallback(() => {
    setActiveStrand((prev) => {
      if (prev === STRAND_IDS.SETTINGS) {
        return lastLearningStrandRef.current;
      }
      lastLearningStrandRef.current = prev;
      return STRAND_IDS.SETTINGS;
    });
  }, []);

  const closeSettingsStrand = useCallback(() => {
    setActiveStrand(lastLearningStrandRef.current);
  }, []);

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent): void => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setSpotlightOpen((v) => !v);
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === ",") {
        ev.preventDefault();
        toggleSettingsStrand();
      } else if ((ev.metaKey || ev.ctrlKey) && (ev.key === "=" || ev.key === "+")) {
        ev.preventDefault();
        stepZoom("in");
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === "-") {
        ev.preventDefault();
        stepZoom("out");
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === "0") {
        ev.preventDefault();
        stepZoom("reset");
      } else if (ev.key === "Escape") {
        setSpotlightOpen(false);
      }
    };

    const onMenuCommand = (ev: Event): void => {
      const detail = (ev as CustomEvent<{ command?: NativeMenuCommand } | NativeMenuCommand>)
        .detail;
      const cmd = typeof detail === "string" ? detail : detail?.command;
      if (cmd === NATIVE_MENU_COMMANDS.TOGGLE_SIDEBAR) setSidebarOpen((v) => !v);
      else if (cmd === NATIVE_MENU_COMMANDS.TOGGLE_INSPECTOR) setInspectorOpen((v) => !v);
      else if (cmd === NATIVE_MENU_COMMANDS.OPEN_SETTINGS) selectStrand(STRAND_IDS.SETTINGS);
      else if (cmd === NATIVE_MENU_COMMANDS.CHECK_UPDATES) {
        selectStrand(STRAND_IDS.SETTINGS);
        void triggerUpdateCheck();
      } else if (cmd === NATIVE_MENU_COMMANDS.OPEN_SEARCH) setSpotlightOpen(true);
      else if (cmd === NATIVE_MENU_COMMANDS.EXPORT_CSV) exportCsv();
      else if (cmd === NATIVE_MENU_COMMANDS.EXPORT_ANKI) exportAnki();
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_1) selectStrand(STRAND_IDS.COURSE);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_2) selectStrand(STRAND_IDS.GRAMMAR);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_3) selectStrand(STRAND_IDS.PRACTICE);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_4) selectStrand(STRAND_IDS.BERLIN);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_5) selectStrand(STRAND_IDS.FLUENCY);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_6) selectStrand(STRAND_IDS.MORPHOLOGY);
      else if (cmd === NATIVE_MENU_COMMANDS.RUN_CALIBRATION) {
        updateSettings({ calibrationCompleted: false });
        selectStrand(STRAND_IDS.PRACTICE);
      } else if (cmd === NATIVE_MENU_COMMANDS.PLAY_SELECTION) playActiveSelection();
      else if (cmd === NATIVE_MENU_COMMANDS.ZOOM_IN) stepZoom("in");
      else if (cmd === NATIVE_MENU_COMMANDS.ZOOM_OUT) stepZoom("out");
      else if (cmd === NATIVE_MENU_COMMANDS.ZOOM_RESET) stepZoom("reset");
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("helle:menuCommand", onMenuCommand);
    window.addEventListener("helle:command", onMenuCommand);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("helle:menuCommand", onMenuCommand);
      window.removeEventListener("helle:command", onMenuCommand);
    };
  }, [
    exportAnki,
    exportCsv,
    playActiveSelection,
    selectStrand,
    stepZoom,
    toggleSettingsStrand,
    triggerUpdateCheck,
    updateSettings,
  ]);

  const knownIds = useMemo(
    () =>
      Object.values(snapshot.cards)
        .filter((c) => c.stability >= KNOWN_STABILITY_THRESHOLD_DAYS)
        .map((c) => c.lexemeId),
    [snapshot.cards],
  );
  const coverage = useMemo(
    () => computeBerlinCoverage(Object.values(snapshot.cards)),
    [snapshot.cards],
  );

  const shellProps = {
    locale,
    isNativeHost: nativeHost,
    sidebarOpen,
    inspectorOpen,
    activeStrand,
    morphView,
    activeUnitId: settings.activeUnitId,
    activeGrammarModuleId: settings.activeGrammarModuleId,
    completedUnitIds: settings.completedUnitIds,
    activeCategoryId,
    activeCefrFilter: settings.activeCefrFilter,
    activeCornelsenTopicId: settings.activeCornelsenTopicId,
    audioSpeed: settings.audioSpeed,
    spokenCoveragePercent: coverage.spokenCoveragePercent,
    estimatedUnlockedFamilies: coverage.estimatedUnlockedFamilies,
    targetFamilies: coverage.targetFamilies,
    onToggleSidebar: () => setSidebarOpen((v) => !v),
    onToggleInspector: () => setInspectorOpen((v) => !v),
    onSelectStrand: selectStrand,
    onSelectMorphView: setMorphView,
    onSelectUnit: selectUnit,
    onSelectGrammarModule: selectGrammarModule,
    onSelectCategory: selectCategory,
    onSelectCefr: (lvl: LearnerSettings["activeCefrFilter"]) =>
      updateSettings({ activeCefrFilter: lvl }),
    onSelectCornelsen: selectCornelsen,
    onToggleAudioSpeed: () =>
      updateSettings({ audioSpeed: settings.audioSpeed === 1.0 ? 0.8 : 1.0 }),
    onOpenSearch: () => setSpotlightOpen(true),
    onOpenSettings: toggleSettingsStrand,
    appVersion: HELLE_APP_VERSION,
    updateStatus: updateReport.status,
    latestVersion: updateReport.latestVersion,
    showUpdateBanner:
      updateReport.status === UPDATE_STATUS_CODES.AVAILABLE &&
      updateReport.latestVersion !== settings.dismissedUpdateVersion,
    onOpenReleaseDownload: () => openExternalReleaseUrl(updateReport.releaseUrl),
    onDismissUpdateBanner: () =>
      updateSettings({ dismissedUpdateVersion: updateReport.latestVersion }),
    onNativeWindowDrag: triggerNativeWindowDrag,
    canvasRef,
  };

  const morphologyProps = {
    activeView: morphView,
    activeCategoryId,
    activeCefr: settings.activeCefrFilter,
    activeCornelsenTopicId: settings.activeCornelsenTopicId,
    selectedRootId,
    selectedVerbId,
    selectedNounId,
    selectedAdjectiveId,
    locale,
    showDots: settings.showSyllableDots,
    showVowelLength: settings.showVowelLength,
    zoomStep,
    coverage,
    onChangeZoom: setZoomStep,
    onSelectRoot: selectRoot,
    onSelectVerb: selectVerb,
    onSelectNoun: selectNoun,
    onSelectAdjective: selectAdjective,
    onPlayAudio: playGerman,
  };

  const settingsProps = {
    settings,
    limits: SETTINGS_LIMITS,
    appVersion: HELLE_APP_VERSION,
    updateStatus: updateReport.status,
    latestVersion: updateReport.latestVersion,
    hasKeychainKey,
    apkgSummaryText,
    onUpdate: updateSettings,
    onCheckUpdates: () => void triggerUpdateCheck(),
    onOpenReleaseDownload: () => openExternalReleaseUrl(updateReport.releaseUrl),
    onSaveKeychainKey: handleSaveKeychainKey,
    onClearKeychainKey: handleClearKeychainKey,
    onImportApkgBytes: importApkgBytes,
    onExportCsv: exportCsv,
    onExportAnki: exportAnki,
    onOpenVoicePrefs: openMacVoiceSettings,
    onClose: closeSettingsStrand,
  };

  return {
    snapshot,
    settings,
    locale,
    shellProps,
    morphologyProps,
    settingsProps,
    nativeHost,
    activeStrand,
    morphView,
    activeCategoryId,
    selectedRootId,
    selectedVerbId,
    selectedNounId,
    selectedAdjectiveId,
    selectedVerb: selectedVerbId ? (DERIVED_VERB_BY_ID.get(selectedVerbId) ?? null) : null,
    selectedNoun: selectedNounId ? (NOUN_BY_ID.get(selectedNounId) ?? null) : null,
    selectedAdjective: selectedAdjectiveId
      ? (ADJECTIVE_BY_ID.get(selectedAdjectiveId) ?? null)
      : null,
    selectedFoundation: selectedFoundationId
      ? (FOUNDATION_BY_ID.get(selectedFoundationId) ?? null)
      : null,
    zoomStep,
    sidebarOpen,
    inspectorOpen,
    spotlightOpen,
    hasKeychainKey,
    apkgSummaryText,
    knownIds,
    coverage,
    canvasRef,
    limits: SETTINGS_LIMITS,
    setActiveStrand: selectStrand,
    closeSettingsStrand,
    setMorphView,
    setZoomStep,
    setSidebarOpen,
    setInspectorOpen,
    setSpotlightOpen,
    updateSettings,
    toggleZeroTranslation: () =>
      updateSettings({ zeroTranslationMode: !settings.zeroTranslationMode }),
    playGerman,
    selectRoot,
    selectVerb,
    selectNoun,
    selectAdjective,
    selectFoundation,
    focusLexemeInInspectorOnly,
    selectUnit,
    completeUnit,
    selectGrammarModule,
    openRootInTree,
    selectCategory,
    selectCornelsen,
    inspectLexemeById,
    handleSpotlightResult,
    completeCalibration,
    reopenCalibration: () => updateSettings({ calibrationCompleted: false }),
    gradeCard,
    exportCsv,
    exportAnki,
    importApkgBytes,
    handleSaveKeychainKey,
    handleClearKeychainKey,
    openVoicePrefs: openMacVoiceSettings,
    onNativeWindowDrag: triggerNativeWindowDrag,
  };
}
