import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ADJECTIVE_BY_ID,
  ADJECTIVE_ENTRIES,
  ALL_DERIVED_VERBS,
  BERLIN_DIALOGUES,
  CORNELSEN_TOPIC_BY_ID,
  CORNELSEN_TOPICS,
  COURSE_UNIT_BY_ID,
  COURSE_UNITS,
  DEFAULT_CORPUS_SELECTION,
  DERIVED_VERB_BY_ID,
  FOUNDATION_BY_ID,
  GRAMMAR_MODULE_BY_ID,
  GRAMMAR_THEORY_MODULES,
  LEXEME_KIND_BY_ID,
  NOUN_BY_ID,
  NOUN_ENTRIES,
  VERB_CATEGORIES,
  VERB_ROOT_BY_ID,
  VERB_ROOTS,
  type CefrLevel,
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
  type UnitLessonStepId,
} from "@helle/db";
import {
  HELLE_APP_VERSION,
  HELLE_RELEASES_URL,
  LOCALE_BADGE_CODE,
  LOCALE_BCP47,
  MORPHOLOGY_VIEWS,
  NATIVE_MENU_COMMANDS,
  STRAND_IDS,
  translate,
  UPDATE_STATUS_CODES,
  type CornelsenVolumeFilter,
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
  requestNativeWindowClose,
  saveKeychainApiKey,
  speakGermanWithSyllables,
  syncNativeTitlebarHitRegions,
  syncNativeWindowChrome,
  triggerNativeWindowDrag,
  type HelleUpdateReport,
} from "./index";

export type TreeCanvasZoomStep = 90 | 100 | 115;
const KNOWN_STABILITY_THRESHOLD_DAYS = 3;

export interface PlatformInspectorGuide {
  badge: string;
  title: string;
  summary: string;
  cornelsenRef?: string;
  bulletPoints?: readonly string[];
  linkedGrammarModule?: { id: string; label: string };
  linkedUnits?: readonly { id: string; label: string }[];
  sampleLexemes?: readonly { id: string; labelDe: string; gloss: string }[];
}

export function useHelleWorkspaceController() {
  const driver = useMemo(() => createBrowserOrNativeDriver(), []);
  const [snapshot, setSnapshotState] = useState<HelleDatabaseSnapshot>(
    () => driver.load() ?? createDefaultSnapshot(),
  );

  const commitSnapshot = useCallback(
    (updater: (prev: HelleDatabaseSnapshot) => HelleDatabaseSnapshot) => {
      setSnapshotState((prev) => {
        const next = updater(prev);
        driver.save(next);
        return next;
      });
    },
    [driver],
  );

  const initialStrand: StrandId =
    snapshot.settings.activeStrand === STRAND_IDS.SETTINGS
      ? STRAND_IDS.COURSE
      : snapshot.settings.activeStrand;
  const initialMorphView: MorphologyViewId = snapshot.settings.activeMorphView;
  const initialRootId = VERB_ROOT_BY_ID.has(snapshot.settings.activeRootId)
    ? snapshot.settings.activeRootId
    : DEFAULT_CORPUS_SELECTION.ROOT_ID;
  const initialUnitFirstLexemeId =
    (COURSE_UNIT_BY_ID.get(snapshot.settings.activeUnitId) ?? COURSE_UNITS[0])
      ?.essentialLexemeIds[0] ?? "fnd_surv_greetings";
  const initialLexemeKind = LEXEME_KIND_BY_ID.get(initialUnitFirstLexemeId);

  const [activeStrand, setActiveStrand] = useState<StrandId>(initialStrand);
  const [morphView, setMorphViewState] = useState<MorphologyViewId>(initialMorphView);
  const [activeCategoryId, setActiveCategoryId] = useState<string | "ALL">("ALL");
  const [nounsCefrFilter, setNounsCefrFilter] = useState<CefrLevel | "ALL">("ALL");
  const [selectedRootId, setSelectedRootId] = useState<string>(() => {
    if (initialStrand === STRAND_IDS.COURSE && initialLexemeKind === "VERB") {
      return DERIVED_VERB_BY_ID.get(initialUnitFirstLexemeId)?.rootId ?? initialRootId;
    }
    return initialRootId;
  });
  const [selectedVerbId, setSelectedVerbId] = useState<string | null>(() => {
    if (initialStrand === STRAND_IDS.MORPHOLOGY) {
      return (
        VERB_ROOT_BY_ID.get(initialRootId)?.derivatives[0]?.id ?? DEFAULT_CORPUS_SELECTION.VERB_ID
      );
    }
    if (initialStrand === STRAND_IDS.BERLIN) {
      return DERIVED_VERB_BY_ID.has("lex_v_ausdrucken_01")
        ? "lex_v_ausdrucken_01"
        : DEFAULT_CORPUS_SELECTION.VERB_ID;
    }
    if (initialStrand === STRAND_IDS.CORNELSEN) {
      const firstTopic = CORNELSEN_TOPICS[0];
      if (firstTopic && firstTopic.targetView !== "NOUNS") {
        return ALL_DERIVED_VERBS.find((v) => v.cornelsenTopicId === firstTopic.id)?.id ?? null;
      }
      return null;
    }
    if (initialStrand === STRAND_IDS.COURSE && initialLexemeKind === "VERB") {
      return initialUnitFirstLexemeId;
    }
    return null;
  });
  const [selectedNounId, setSelectedNounId] = useState<string | null>(() => {
    if (initialStrand === STRAND_IDS.NOUNS) {
      return NOUN_ENTRIES[0]?.id ?? null;
    }
    if (initialStrand === STRAND_IDS.CORNELSEN && CORNELSEN_TOPICS[0]?.targetView === "NOUNS") {
      return NOUN_ENTRIES[0]?.id ?? null;
    }
    if (initialStrand === STRAND_IDS.COURSE && initialLexemeKind === "NOUN") {
      return initialUnitFirstLexemeId;
    }
    return null;
  });
  const [selectedAdjectiveId, setSelectedAdjectiveId] = useState<string | null>(() =>
    initialStrand === STRAND_IDS.COURSE && initialLexemeKind === "ADJECTIVE"
      ? initialUnitFirstLexemeId
      : null,
  );
  const [selectedFoundationId, setSelectedFoundationId] = useState<string | null>(() =>
    initialStrand === STRAND_IDS.COURSE && initialLexemeKind === "FOUNDATION"
      ? initialUnitFirstLexemeId
      : null,
  );
  const [cornelsenVolumeFilter, setCornelsenVolumeFilter] = useState<CornelsenVolumeFilter>("ALL");
  const [focusedCornelsenTopicId, setFocusedCornelsenTopicId] = useState<string>(
    CORNELSEN_TOPICS[0]?.id ?? "corn_a1b1_praesens_vokal",
  );
  const [zoomStep, setZoomStep] = useState<TreeCanvasZoomStep>(100);
  const [settingsOpen, setSettingsOpen] = useState(false);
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

  const lastLearningStrandRef = useRef<StrandId>(initialStrand);
  const canvasRef = useRef<HTMLElement | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);
  const updateAbortRef = useRef<AbortController | null>(null);
  const hasAutoCheckedRef = useRef(false);

  const { settings } = snapshot;
  const locale = settings.uiLocale;
  const sidebarOpen = settings.sidebarOpen;
  const inspectorOpen = settings.inspectorOpen;
  const nativeHost = useMemo(() => isNativeMacHost(), []);

  useEffect(() => {
    driver.save(snapshot);
  }, [driver, snapshot]);

  useEffect(() => {
    const flushNow = (): void => driver.flush();
    window.addEventListener("beforeunload", flushNow);
    window.addEventListener("pagehide", flushNow);
    const onVisibility = (): void => {
      if (document.visibilityState === "hidden") driver.flush();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("beforeunload", flushNow);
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
    root.style.setProperty("--sidebar-open-w", `${settings.sidebarWidthPx}px`);
    root.style.setProperty("--inspector-open-w", `${settings.inspectorWidthPx}px`);
    root.lang = LOCALE_BCP47[settings.uiLocale];
    syncNativeWindowChrome({ theme: settings.theme, locale: settings.uiLocale });
  }, [
    settings.theme,
    settings.glassOpacityPercent,
    settings.germanFontFloorPx,
    settings.sidebarWidthPx,
    settings.inspectorWidthPx,
    settings.uiLocale,
  ]);

  useEffect(() => {
    if (!nativeHost) return;
    let rafId = requestAnimationFrame(() => {
      syncNativeTitlebarHitRegions();
    });
    const onResize = (): void => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        syncNativeTitlebarHitRegions();
      });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [
    activeStrand,
    cornelsenVolumeFilter,
    inspectorOpen,
    locale,
    morphView,
    nativeHost,
    settings.calibrationCompleted,
    settings.inspectorWidthPx,
    settings.sidebarWidthPx,
    settingsOpen,
    sidebarOpen,
    spotlightOpen,
  ]);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.scrollTop = 0;
    }
  }, [activeStrand, morphView]);

  const updateSettings = useCallback(
    (patch: Partial<LearnerSettings>) => {
      commitSnapshot((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },
    [commitSnapshot],
  );

  const setSidebarOpen = useCallback(
    (nextOrUpdater: boolean | ((prev: boolean) => boolean)) => {
      commitSnapshot((prev) => {
        const nextOpen =
          typeof nextOrUpdater === "function"
            ? nextOrUpdater(prev.settings.sidebarOpen)
            : nextOrUpdater;
        return {
          ...prev,
          settings: { ...prev.settings, sidebarOpen: nextOpen },
        };
      });
    },
    [commitSnapshot],
  );

  const setInspectorOpen = useCallback(
    (nextOrUpdater: boolean | ((prev: boolean) => boolean)) => {
      commitSnapshot((prev) => {
        const nextOpen =
          typeof nextOrUpdater === "function"
            ? nextOrUpdater(prev.settings.inspectorOpen)
            : nextOrUpdater;
        return {
          ...prev,
          settings: { ...prev.settings, inspectorOpen: nextOpen },
        };
      });
    },
    [commitSnapshot],
  );

  const resizeSidebarWidth = useCallback(
    (rawWidthPx: number) => {
      const maxAllowed = Math.min(
        SETTINGS_LIMITS.SIDEBAR_WIDTH_MAX_PX,
        Math.max(
          SETTINGS_LIMITS.SIDEBAR_WIDTH_MIN_PX,
          (typeof window !== "undefined" ? window.innerWidth : 1440) -
            (inspectorOpen ? settings.inspectorWidthPx : 0) -
            360,
        ),
      );
      const clamped = Math.round(
        Math.min(maxAllowed, Math.max(SETTINGS_LIMITS.SIDEBAR_WIDTH_MIN_PX, rawWidthPx)),
      );
      updateSettings({ sidebarOpen: true, sidebarWidthPx: clamped });
    },
    [inspectorOpen, settings.inspectorWidthPx, updateSettings],
  );

  const resetSidebarWidth = useCallback(() => {
    updateSettings({
      sidebarOpen: true,
      sidebarWidthPx: SETTINGS_LIMITS.SIDEBAR_WIDTH_DEFAULT_PX,
    });
  }, [updateSettings]);

  const resizeInspectorWidth = useCallback(
    (rawWidthPx: number) => {
      const maxAllowed = Math.min(
        SETTINGS_LIMITS.INSPECTOR_WIDTH_MAX_PX,
        Math.max(
          SETTINGS_LIMITS.INSPECTOR_WIDTH_MIN_PX,
          (typeof window !== "undefined" ? window.innerWidth : 1440) -
            (sidebarOpen ? settings.sidebarWidthPx : 0) -
            360,
        ),
      );
      const clamped = Math.round(
        Math.min(maxAllowed, Math.max(SETTINGS_LIMITS.INSPECTOR_WIDTH_MIN_PX, rawWidthPx)),
      );
      updateSettings({ inspectorOpen: true, inspectorWidthPx: clamped });
    },
    [settings.sidebarWidthPx, sidebarOpen, updateSettings],
  );

  const resetInspectorWidth = useCallback(() => {
    updateSettings({
      inspectorOpen: true,
      inspectorWidthPx: SETTINGS_LIMITS.INSPECTOR_WIDTH_DEFAULT_PX,
    });
  }, [updateSettings]);

  const setMorphView = useCallback(
    (nextView: MorphologyViewId) => {
      setMorphViewState(nextView);
      updateSettings({ activeMorphView: nextView });
    },
    [updateSettings],
  );

  const persistActiveStrand = useCallback(
    (nextStrand: StrandId) => {
      setActiveStrand(nextStrand);
      if (nextStrand !== STRAND_IDS.SETTINGS) {
        lastLearningStrandRef.current = nextStrand;
        updateSettings({ activeStrand: nextStrand });
      }
    },
    [updateSettings],
  );

  const setUnitStep = useCallback(
    (nextStep: UnitLessonStepId) => {
      updateSettings({ activeUnitStep: nextStep });
    },
    [updateSettings],
  );

  const updateUnitExerciseProgress = useCallback(
    (exerciseId: string, pickedIndices: number[]) => {
      commitSnapshot((prev) => {
        const nextMap = { ...prev.settings.unitExerciseProgress };
        if (pickedIndices.length === 0) {
          delete nextMap[exerciseId];
        } else {
          nextMap[exerciseId] = [...pickedIndices];
        }
        return {
          ...prev,
          settings: {
            ...prev.settings,
            unitExerciseProgress: nextMap,
          },
        };
      });
    },
    [commitSnapshot],
  );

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

  const selectRoot = useCallback(
    (rootId: string) => {
      setSelectedRootId(rootId);
      updateSettings({ activeRootId: rootId });
      const root = VERB_ROOT_BY_ID.get(rootId);
      setSelectedVerbId(root?.derivatives[0]?.id ?? null);
      setSelectedNounId(null);
      setSelectedAdjectiveId(null);
      setSelectedFoundationId(null);
    },
    [updateSettings],
  );

  const selectVerb = useCallback(
    (verbId: string) => {
      const verb = DERIVED_VERB_BY_ID.get(verbId);
      if (verb) {
        setSelectedRootId(verb.rootId);
        updateSettings({ activeRootId: verb.rootId });
      }
      setSelectedVerbId(verbId);
      setSelectedNounId(null);
      setSelectedAdjectiveId(null);
      setSelectedFoundationId(null);
      setInspectorOpen(true);
    },
    [updateSettings],
  );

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

  const clearSelectedLexemes = useCallback(() => {
    setSelectedVerbId(null);
    setSelectedNounId(null);
    setSelectedAdjectiveId(null);
    setSelectedFoundationId(null);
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
      commitSnapshot((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          activeStrand: STRAND_IDS.COURSE,
          activeUnitId: unitId,
          activeUnitStep:
            prev.settings.activeUnitId === unitId ? prev.settings.activeUnitStep : "step1",
        },
      }));
      setActiveStrand(STRAND_IDS.COURSE);
      lastLearningStrandRef.current = STRAND_IDS.COURSE;
      const unit = COURSE_UNIT_BY_ID.get(unitId);
      const firstId = unit?.essentialLexemeIds[0];
      if (firstId) {
        focusLexemeInInspectorOnly(firstId);
      }
    },
    [commitSnapshot, focusLexemeInInspectorOnly],
  );

  const selectGrammarModule = useCallback(
    (moduleId: string) => {
      updateSettings({
        activeGrammarModuleId: moduleId,
        activeStrand: STRAND_IDS.GRAMMAR,
      });
      clearSelectedLexemes();
      setActiveStrand(STRAND_IDS.GRAMMAR);
      lastLearningStrandRef.current = STRAND_IDS.GRAMMAR;
    },
    [clearSelectedLexemes, updateSettings],
  );

  const openRootInTree = useCallback(
    (rootId: string) => {
      setActiveCategoryId("ALL");
      selectRoot(rootId);
      setMorphView(MORPHOLOGY_VIEWS.TREE);
      persistActiveStrand(STRAND_IDS.MORPHOLOGY);
    },
    [persistActiveStrand, selectRoot, setMorphView],
  );

  const completeUnit = useCallback(
    (unitId: string, nextUnitId?: string) => {
      const unit = COURSE_UNIT_BY_ID.get(unitId);
      commitSnapshot((prev) => {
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
            activeUnitStep: nextUnitId ? "step1" : prev.settings.activeUnitStep,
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
    [commitSnapshot, focusLexemeInInspectorOnly],
  );

  const focusCornelsenTopicInInspector = useCallback(
    (topicId: string) => {
      const topic = CORNELSEN_TOPIC_BY_ID.get(topicId);
      if (!topic) return;
      if (topic.targetView === "NOUNS") {
        const firstNoun = NOUN_ENTRIES[0];
        if (firstNoun) selectNoun(firstNoun.id);
        return;
      }
      const matchingVerb = ALL_DERIVED_VERBS.find((v) => v.cornelsenTopicId === topic.id);
      if (matchingVerb) {
        selectVerb(matchingVerb.id);
      } else {
        clearSelectedLexemes();
      }
    },
    [clearSelectedLexemes, selectNoun, selectVerb],
  );

  const selectCornelsen = useCallback(
    (topic: CornelsenTopic | null) => {
      if (!topic) return;
      setCornelsenVolumeFilter((prev) => (prev === "ALL" || prev === topic.volume ? prev : "ALL"));
      setFocusedCornelsenTopicId(topic.id);
      persistActiveStrand(STRAND_IDS.CORNELSEN);
      focusCornelsenTopicInInspector(topic.id);
    },
    [focusCornelsenTopicInInspector, persistActiveStrand],
  );

  const selectCornelsenVolume = useCallback(
    (vol: CornelsenVolumeFilter) => {
      setCornelsenVolumeFilter(vol);
      const matching = CORNELSEN_TOPICS.filter((t) => vol === "ALL" || t.volume === vol);
      if (!matching.some((t) => t.id === focusedCornelsenTopicId) && matching[0]) {
        setFocusedCornelsenTopicId(matching[0].id);
        focusCornelsenTopicInInspector(matching[0].id);
      }
    },
    [focusCornelsenTopicInInspector, focusedCornelsenTopicId],
  );

  const selectNounsCefr = useCallback(
    (lvl: CefrLevel | "ALL") => {
      setNounsCefrFilter(lvl);
      if (lvl === "ALL") return;
      const activeNoun = selectedNounId ? NOUN_BY_ID.get(selectedNounId) : undefined;
      const activeAdj = selectedAdjectiveId ? ADJECTIVE_BY_ID.get(selectedAdjectiveId) : undefined;
      const stillVisible =
        (activeNoun && activeNoun.cefr === lvl) || (activeAdj && activeAdj.cefr === lvl);
      if (!stillVisible) {
        const nextNoun = NOUN_ENTRIES.find((n) => n.cefr === lvl);
        if (nextNoun) {
          selectNoun(nextNoun.id);
        } else {
          const nextAdj = ADJECTIVE_ENTRIES.find((a) => a.cefr === lvl);
          if (nextAdj) selectAdjective(nextAdj.id);
        }
      }
    },
    [selectAdjective, selectNoun, selectedAdjectiveId, selectedNounId],
  );

  const exploreCornelsenTarget = useCallback(
    (topic: CornelsenTopic) => {
      if (topic.targetView === "NOUNS") {
        const firstNoun =
          NOUN_ENTRIES.find((n) => nounsCefrFilter === "ALL" || n.cefr === nounsCefrFilter) ??
          NOUN_ENTRIES[0];
        if (firstNoun) selectNoun(firstNoun.id);
        persistActiveStrand(STRAND_IDS.NOUNS);
        return;
      }
      if (topic.targetView === "CASES") {
        clearSelectedLexemes();
        persistActiveStrand(STRAND_IDS.CASES);
        return;
      }
      setActiveCategoryId("ALL");
      setMorphView(MORPHOLOGY_VIEWS.TREE);
      const matchingVerb = ALL_DERIVED_VERBS.find((d) => d.cornelsenTopicId === topic.id);
      if (matchingVerb) {
        selectVerb(matchingVerb.id);
      } else {
        selectRoot(DEFAULT_CORPUS_SELECTION.ROOT_ID);
      }
      persistActiveStrand(STRAND_IDS.MORPHOLOGY);
    },
    [
      clearSelectedLexemes,
      nounsCefrFilter,
      persistActiveStrand,
      selectNoun,
      selectRoot,
      selectVerb,
      setMorphView,
    ],
  );

  const inspectLexemeById = useCallback(
    (lexemeId: string) => {
      const kind = LEXEME_KIND_BY_ID.get(lexemeId);
      if (kind === "FOUNDATION") {
        const hostUnit =
          COURSE_UNITS.find((u) => u.essentialLexemeIds.includes(lexemeId)) ?? COURSE_UNITS[0];
        if (hostUnit) {
          updateSettings({
            activeUnitId: hostUnit.id,
            activeStrand: STRAND_IDS.COURSE,
          });
        }
        persistActiveStrand(STRAND_IDS.COURSE);
        selectFoundation(lexemeId);
        return;
      }
      if (kind === "NOUN") {
        setNounsCefrFilter("ALL");
        persistActiveStrand(STRAND_IDS.NOUNS);
        selectNoun(lexemeId);
      } else if (kind === "ADJECTIVE") {
        setNounsCefrFilter("ALL");
        persistActiveStrand(STRAND_IDS.NOUNS);
        selectAdjective(lexemeId);
      } else if (kind === "VERB") {
        setActiveCategoryId("ALL");
        setMorphView(MORPHOLOGY_VIEWS.TREE);
        persistActiveStrand(STRAND_IDS.MORPHOLOGY);
        selectVerb(lexemeId);
      }
    },
    [
      persistActiveStrand,
      selectAdjective,
      selectFoundation,
      selectNoun,
      selectVerb,
      setMorphView,
      updateSettings,
    ],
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
        inspectLexemeById(hit.id);
        return;
      }
      if (hit.kind === "CORNELSEN") {
        const topic = CORNELSEN_TOPIC_BY_ID.get(hit.id) ?? null;
        selectCornelsen(topic);
        return;
      }
      inspectLexemeById(hit.id);
    },
    [inspectLexemeById, selectCornelsen, selectGrammarModule, selectUnit],
  );

  const selectCategory = useCallback(
    (categoryId: string | "ALL", firstRootId?: string) => {
      setActiveCategoryId(categoryId);
      persistActiveStrand(STRAND_IDS.MORPHOLOGY);
      if (morphView !== MORPHOLOGY_VIEWS.TREE && morphView !== MORPHOLOGY_VIEWS.MATRIX) {
        setMorphView(MORPHOLOGY_VIEWS.TREE);
      }
      if (firstRootId) {
        selectRoot(firstRootId);
      }
    },
    [morphView, persistActiveStrand, selectRoot, setMorphView],
  );

  const completeCalibration = useCallback(
    (knownLexemeIds: string[]) => {
      const seeded = seedCalibrationPriors(knownLexemeIds);
      const nextCards = Object.fromEntries(seeded.map((c) => [c.lexemeId, c]));
      commitSnapshot((prev) => ({
        ...prev,
        cards: { ...prev.cards, ...nextCards },
        settings: { ...prev.settings, calibrationCompleted: true },
      }));
    },
    [commitSnapshot],
  );

  const gradeCard = useCallback(
    (
      lexemeId: string,
      grade: 1 | 2 | 3 | 4,
      latencyMs: number,
      targetCharCount: number,
      wrongUserInput?: string,
    ) => {
      commitSnapshot((prev) => {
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
    [commitSnapshot],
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
      if (next === STRAND_IDS.SETTINGS) {
        setSettingsOpen((v) => !v);
        return;
      }
      setSettingsOpen(false);
      if (next === STRAND_IDS.COURSE) {
        const unit = COURSE_UNIT_BY_ID.get(settings.activeUnitId) ?? COURSE_UNITS[0];
        const firstId = unit?.essentialLexemeIds[0];
        if (firstId) focusLexemeInInspectorOnly(firstId);
      } else if (
        next === STRAND_IDS.GRAMMAR ||
        next === STRAND_IDS.PRACTICE ||
        next === STRAND_IDS.FLUENCY ||
        next === STRAND_IDS.CASES
      ) {
        clearSelectedLexemes();
      } else if (next === STRAND_IDS.MORPHOLOGY) {
        if (morphView !== MORPHOLOGY_VIEWS.TREE && morphView !== MORPHOLOGY_VIEWS.MATRIX) {
          setMorphView(MORPHOLOGY_VIEWS.TREE);
        }
        const categoryRoots =
          activeCategoryId === "ALL"
            ? VERB_ROOTS
            : VERB_ROOTS.filter((r) => r.categoryId === activeCategoryId);
        const currentVerbRoot = selectedVerbId
          ? VERB_ROOT_BY_ID.get(DERIVED_VERB_BY_ID.get(selectedVerbId)?.rootId ?? "")
          : undefined;
        const rootMatchesCategory =
          currentVerbRoot !== undefined &&
          (activeCategoryId === "ALL" || currentVerbRoot.categoryId === activeCategoryId);

        if (!selectedVerbId || !rootMatchesCategory) {
          const fallbackRoot =
            categoryRoots.find((r) => r.id === selectedRootId) ??
            categoryRoots[0] ??
            VERB_ROOT_BY_ID.get(DEFAULT_CORPUS_SELECTION.ROOT_ID);
          if (fallbackRoot) {
            selectRoot(fallbackRoot.id);
          } else {
            selectVerb(DEFAULT_CORPUS_SELECTION.VERB_ID);
          }
        } else {
          setSelectedNounId(null);
          setSelectedAdjectiveId(null);
          setSelectedFoundationId(null);
        }
      } else if (next === STRAND_IDS.NOUNS) {
        const activeNoun = selectedNounId ? NOUN_BY_ID.get(selectedNounId) : undefined;
        const activeAdj = selectedAdjectiveId
          ? ADJECTIVE_BY_ID.get(selectedAdjectiveId)
          : undefined;
        const matchesNounsCefr =
          (activeNoun && (nounsCefrFilter === "ALL" || activeNoun.cefr === nounsCefrFilter)) ||
          (activeAdj && (nounsCefrFilter === "ALL" || activeAdj.cefr === nounsCefrFilter));
        if (!matchesNounsCefr) {
          const firstNoun =
            NOUN_ENTRIES.find((n) => nounsCefrFilter === "ALL" || n.cefr === nounsCefrFilter) ??
            NOUN_ENTRIES[0];
          if (firstNoun) selectNoun(firstNoun.id);
        } else {
          setSelectedVerbId(null);
          setSelectedFoundationId(null);
        }
      } else if (next === STRAND_IDS.CORNELSEN) {
        focusCornelsenTopicInInspector(focusedCornelsenTopicId);
      } else if (next === STRAND_IDS.BERLIN) {
        const xrayVerb = DERIVED_VERB_BY_ID.get("lex_v_ausdrucken_01");
        selectVerb(xrayVerb ? xrayVerb.id : DEFAULT_CORPUS_SELECTION.VERB_ID);
      }

      setActiveStrand((prev) => {
        if (prev !== STRAND_IDS.SETTINGS) {
          lastLearningStrandRef.current = prev;
        }
        return next;
      });
      lastLearningStrandRef.current = next;
      updateSettings({ activeStrand: next });
    },
    [
      activeCategoryId,
      clearSelectedLexemes,
      focusCornelsenTopicInInspector,
      focusedCornelsenTopicId,
      focusLexemeInInspectorOnly,
      morphView,
      nounsCefrFilter,
      selectNoun,
      selectRoot,
      selectVerb,
      selectedAdjectiveId,
      selectedNounId,
      selectedRootId,
      selectedVerbId,
      setMorphView,
      settings.activeUnitId,
      updateSettings,
    ],
  );

  const toggleSettingsStrand = useCallback(() => {
    setSettingsOpen((v) => !v);
  }, []);

  const closeSettingsStrand = useCallback(() => {
    setSettingsOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent): void => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setSpotlightOpen((v) => !v);
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === ",") {
        ev.preventDefault();
        setSettingsOpen((v) => !v);
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "w") {
        if (spotlightOpen) {
          ev.preventDefault();
          setSpotlightOpen(false);
        } else if (settingsOpen) {
          ev.preventDefault();
          setSettingsOpen(false);
        }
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
        if (spotlightOpen) {
          ev.preventDefault();
          setSpotlightOpen(false);
        } else if (settingsOpen) {
          ev.preventDefault();
          setSettingsOpen(false);
        }
      }
    };

    const onMenuCommand = (ev: Event): void => {
      const detail = (ev as CustomEvent<{ command?: NativeMenuCommand } | NativeMenuCommand>)
        .detail;
      const cmd = typeof detail === "string" ? detail : detail?.command;
      if (cmd === NATIVE_MENU_COMMANDS.TOGGLE_SIDEBAR) setSidebarOpen((v) => !v);
      else if (cmd === NATIVE_MENU_COMMANDS.TOGGLE_INSPECTOR) setInspectorOpen((v) => !v);
      else if (cmd === NATIVE_MENU_COMMANDS.OPEN_SETTINGS) setSettingsOpen(true);
      else if (cmd === NATIVE_MENU_COMMANDS.CHECK_UPDATES) {
        setSettingsOpen(true);
        void triggerUpdateCheck();
      } else if (cmd === NATIVE_MENU_COMMANDS.CLOSE_OR_DISMISS) {
        if (spotlightOpen) {
          setSpotlightOpen(false);
        } else if (settingsOpen) {
          setSettingsOpen(false);
        } else {
          requestNativeWindowClose();
        }
      } else if (cmd === NATIVE_MENU_COMMANDS.OPEN_SEARCH) setSpotlightOpen(true);
      else if (cmd === NATIVE_MENU_COMMANDS.EXPORT_CSV) exportCsv();
      else if (cmd === NATIVE_MENU_COMMANDS.EXPORT_ANKI) exportAnki();
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_1) selectStrand(STRAND_IDS.COURSE);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_2) selectStrand(STRAND_IDS.GRAMMAR);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_3) selectStrand(STRAND_IDS.PRACTICE);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_4) selectStrand(STRAND_IDS.BERLIN);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_5) selectStrand(STRAND_IDS.FLUENCY);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_6) selectStrand(STRAND_IDS.MORPHOLOGY);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_7) selectStrand(STRAND_IDS.NOUNS);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_8) selectStrand(STRAND_IDS.CASES);
      else if (cmd === NATIVE_MENU_COMMANDS.STRAND_9) selectStrand(STRAND_IDS.CORNELSEN);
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
    setInspectorOpen,
    setSidebarOpen,
    settingsOpen,
    spotlightOpen,
    stepZoom,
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

  const toolbarSubtitle = useMemo(() => {
    if (activeStrand === STRAND_IDS.COURSE) {
      const unit = COURSE_UNIT_BY_ID.get(settings.activeUnitId) ?? COURSE_UNITS[0];
      return translate(locale, "toolbar.sub.course", {
        num: unit?.unitNumber ?? 1,
        total: COURSE_UNITS.length,
        done: settings.completedUnitIds.length,
      });
    }
    if (activeStrand === STRAND_IDS.GRAMMAR) {
      const mod =
        GRAMMAR_MODULE_BY_ID.get(settings.activeGrammarModuleId) ?? GRAMMAR_THEORY_MODULES[0];
      return translate(locale, "toolbar.sub.grammar", {
        order: mod?.order ?? 1,
        total: GRAMMAR_THEORY_MODULES.length,
        cefr: mod?.cefr ?? "A1",
      });
    }
    if (activeStrand === STRAND_IDS.PRACTICE) {
      if (!settings.calibrationCompleted) {
        return translate(locale, "toolbar.sub.practiceCalibration");
      }
      return translate(locale, "toolbar.sub.practice", {
        unlocked: coverage.estimatedUnlockedFamilies,
        target: coverage.targetFamilies,
        percent: coverage.spokenCoveragePercent,
      });
    }
    if (activeStrand === STRAND_IDS.BERLIN) {
      const visibleCount = BERLIN_DIALOGUES.filter(
        (d) => settings.activeCefrFilter === "ALL" || d.cefr === settings.activeCefrFilter,
      ).length;
      return translate(locale, "toolbar.sub.berlin", {
        count: visibleCount,
        percent: coverage.spokenCoveragePercent,
      });
    }
    if (activeStrand === STRAND_IDS.FLUENCY) {
      return translate(locale, "toolbar.sub.fluency");
    }
    if (activeStrand === STRAND_IDS.MORPHOLOGY) {
      const cat = VERB_CATEGORIES.find((c) => c.id === activeCategoryId);
      const roots =
        activeCategoryId === "ALL"
          ? VERB_ROOTS
          : VERB_ROOTS.filter((r) => r.categoryId === activeCategoryId);
      const verbCount = roots.reduce((acc, r) => acc + r.derivatives.length, 0);
      return translate(locale, "toolbar.sub.morphology", {
        category: cat
          ? cat.label[locale]
          : translate(locale, "nav.allRoots", { count: VERB_ROOTS.length }),
        roots: roots.length,
        verbs: verbCount,
      });
    }
    if (activeStrand === STRAND_IDS.NOUNS) {
      const nounCount = NOUN_ENTRIES.filter(
        (n) => nounsCefrFilter === "ALL" || n.cefr === nounsCefrFilter,
      ).length;
      const adjCount = ADJECTIVE_ENTRIES.filter(
        (a) => nounsCefrFilter === "ALL" || a.cefr === nounsCefrFilter,
      ).length;
      return translate(locale, "toolbar.sub.nouns", {
        nouns: nounCount,
        adjs: adjCount,
        level: nounsCefrFilter === "ALL" ? translate(locale, "filter.allLevels") : nounsCefrFilter,
      });
    }
    if (activeStrand === STRAND_IDS.CASES) {
      return translate(locale, "toolbar.sub.cases");
    }
    if (activeStrand === STRAND_IDS.CORNELSEN) {
      if (cornelsenVolumeFilter === "ALL") {
        return translate(locale, "toolbar.sub.cornelsen");
      }
      const volCount = CORNELSEN_TOPICS.filter((t) => t.volume === cornelsenVolumeFilter).length;
      return translate(locale, "toolbar.sub.cornelsenFiltered", {
        vol: cornelsenVolumeFilter,
        count: volCount,
      });
    }
    return translate(locale, "toolbar.sub.settings", {
      version: HELLE_APP_VERSION,
      profile: LOCALE_BADGE_CODE[locale],
    });
  }, [
    activeCategoryId,
    activeStrand,
    cornelsenVolumeFilter,
    coverage.estimatedUnlockedFamilies,
    coverage.spokenCoveragePercent,
    coverage.targetFamilies,
    locale,
    nounsCefrFilter,
    settings.activeCefrFilter,
    settings.activeGrammarModuleId,
    settings.activeUnitId,
    settings.calibrationCompleted,
    settings.completedUnitIds.length,
  ]);

  const inspectorContextGuide = useMemo<PlatformInspectorGuide | null>(() => {
    if (activeStrand === STRAND_IDS.GRAMMAR) {
      const mod =
        GRAMMAR_MODULE_BY_ID.get(settings.activeGrammarModuleId) ?? GRAMMAR_THEORY_MODULES[0];
      if (!mod) return null;
      const linkedUnits = COURSE_UNITS.filter((u) => u.grammarModuleId === mod.id).map((u) => ({
        id: u.id,
        label: `U${u.unitNumber} · ${u.title[locale]}`,
      }));
      const sampleVerbs = ALL_DERIVED_VERBS.filter((v) =>
        mod.linkedCornelsenTopicIds.includes(v.cornelsenTopicId),
      )
        .slice(0, 4)
        .map((v) => ({
          id: v.id,
          labelDe: v.syllables,
          gloss: v.natural[locale],
        }));
      return {
        badge: translate(locale, "inspector.context.grammarBadge", { order: mod.order }),
        title: mod.title[locale],
        summary: mod.nativeLensComparison.germanIntuition[locale],
        cornelsenRef: mod.cornelsenRef,
        bulletPoints: mod.keyTakeaways.map((k) => k[locale]),
        linkedUnits,
        sampleLexemes: sampleVerbs,
      };
    }
    if (activeStrand === STRAND_IDS.PRACTICE) {
      return {
        badge: settings.calibrationCompleted ? "FSRS v5" : "SUBTLEX-DE",
        title: translate(
          locale,
          settings.calibrationCompleted
            ? "inspector.context.practiceActiveTitle"
            : "inspector.context.practiceCalTitle",
        ),
        summary: translate(
          locale,
          settings.calibrationCompleted
            ? "inspector.context.practiceActiveBody"
            : "inspector.context.practiceCalBody",
        ),
      };
    }
    if (activeStrand === STRAND_IDS.FLUENCY) {
      return {
        badge: "100 %",
        title: translate(locale, "inspector.context.fluencyTitle"),
        summary: translate(locale, "inspector.context.fluencyBody"),
      };
    }
    if (activeStrand === STRAND_IDS.CASES) {
      const caseSampleVerbs = ["lex_v_einstellen_01", "lex_v_ablegen_01", "lex_v_einziehen_01"]
        .map((id) => DERIVED_VERB_BY_ID.get(id))
        .filter((v): v is NonNullable<typeof v> => v !== undefined)
        .map((v) => ({
          id: v.id,
          labelDe: v.syllables,
          gloss: v.natural[locale],
        }));
      return {
        badge: "Wo / Wohin",
        title: translate(locale, "inspector.context.casesTitle"),
        summary: translate(locale, "inspector.context.casesBody"),
        sampleLexemes: caseSampleVerbs,
      };
    }
    if (activeStrand === STRAND_IDS.CORNELSEN) {
      const topic = CORNELSEN_TOPIC_BY_ID.get(focusedCornelsenTopicId) ?? CORNELSEN_TOPICS[0];
      if (!topic) return null;
      const linkedGrammar = GRAMMAR_THEORY_MODULES.find((m) =>
        m.linkedCornelsenTopicIds.includes(topic.id),
      );
      const linkedUnits = linkedGrammar
        ? COURSE_UNITS.filter((u) => u.grammarModuleId === linkedGrammar.id).map((u) => ({
            id: u.id,
            label: `U${u.unitNumber} · ${u.title[locale]}`,
          }))
        : [];
      return {
        badge: translate(locale, "inspector.context.cornelsenBadge"),
        title: topic.shortTitle[locale],
        summary: linkedGrammar
          ? linkedGrammar.nativeLensComparison.germanIntuition[locale]
          : topic.label[locale],
        cornelsenRef: `${topic.volume} · ${topic.chapterCode}`,
        ...(linkedGrammar
          ? {
              linkedGrammarModule: {
                id: linkedGrammar.id,
                label: translate(locale, "cornelsen.openGrammar", {
                  title: linkedGrammar.title[locale],
                }),
              },
            }
          : {}),
        linkedUnits,
      };
    }
    return null;
  }, [
    activeStrand,
    focusedCornelsenTopicId,
    locale,
    settings.activeGrammarModuleId,
    settings.calibrationCompleted,
  ]);

  const effectiveToolbarCefr =
    activeStrand === STRAND_IDS.NOUNS ? nounsCefrFilter : settings.activeCefrFilter;

  const shellProps = {
    locale,
    isNativeHost: nativeHost,
    sidebarOpen,
    inspectorOpen,
    settingsOpen,
    activeStrand,
    morphView,
    activeUnitId: settings.activeUnitId,
    activeGrammarModuleId: settings.activeGrammarModuleId,
    completedUnitIds: settings.completedUnitIds,
    activeCategoryId,
    activeCefrFilter: effectiveToolbarCefr,
    activeCornelsenTopicId: focusedCornelsenTopicId,
    cornelsenVolumeFilter,
    calibrationCompleted: settings.calibrationCompleted,
    toolbarSubtitle,
    audioSpeed: settings.audioSpeed,
    spokenCoveragePercent: coverage.spokenCoveragePercent,
    estimatedUnlockedFamilies: coverage.estimatedUnlockedFamilies,
    targetFamilies: coverage.targetFamilies,
    onToggleSidebar: () => setSidebarOpen((v) => !v),
    onToggleInspector: () => setInspectorOpen((v) => !v),
    onResizeSidebar: resizeSidebarWidth,
    onResetSidebarWidth: resetSidebarWidth,
    onResizeInspector: resizeInspectorWidth,
    onResetInspectorWidth: resetInspectorWidth,
    onSelectStrand: selectStrand,
    onSelectMorphView: setMorphView,
    onSelectUnit: selectUnit,
    onSelectGrammarModule: selectGrammarModule,
    onSelectCategory: selectCategory,
    onSelectCefr: (lvl: LearnerSettings["activeCefrFilter"]) => {
      if (activeStrand === STRAND_IDS.NOUNS) {
        selectNounsCefr(lvl);
      } else {
        updateSettings({ activeCefrFilter: lvl });
      }
    },
    onSelectCornelsen: selectCornelsen,
    onSelectCornelsenVolume: selectCornelsenVolume,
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
    selectedRootId,
    selectedVerbId,
    locale,
    showDots: settings.showSyllableDots,
    showVowelLength: settings.showVowelLength,
    zoomStep,
    coverage,
    onChangeZoom: setZoomStep,
    onSelectRoot: selectRoot,
    onSelectVerb: selectVerb,
    onPlayAudio: playGerman,
  };

  const nounsProps = {
    activeCefr: nounsCefrFilter,
    selectedNounId,
    selectedAdjectiveId,
    showDots: settings.showSyllableDots,
    showVowelLength: settings.showVowelLength,
    locale,
    onSelectNoun: selectNoun,
    onSelectAdjective: selectAdjective,
    onPlayAudio: playGerman,
  };

  const casesProps = {
    showDots: settings.showSyllableDots,
    locale,
    onPlayAudio: playGerman,
  };

  const cornelsenProps = {
    volumeFilter: cornelsenVolumeFilter,
    focusedTopicId: focusedCornelsenTopicId,
    selectedVerbId,
    showDots: settings.showSyllableDots,
    locale,
    onSelectTopic: (topicId: string) => {
      setFocusedCornelsenTopicId(topicId);
      focusCornelsenTopicInInspector(topicId);
    },
    onInspectVerb: selectVerb,
    onOpenGrammarModule: selectGrammarModule,
    onExploreTarget: exploreCornelsenTarget,
    onPlayAudio: playGerman,
  };

  const selectedVerb = selectedVerbId ? (DERIVED_VERB_BY_ID.get(selectedVerbId) ?? null) : null;
  const selectedNoun = selectedNounId ? (NOUN_BY_ID.get(selectedNounId) ?? null) : null;
  const selectedAdjective = selectedAdjectiveId
    ? (ADJECTIVE_BY_ID.get(selectedAdjectiveId) ?? null)
    : null;
  const selectedFoundation = selectedFoundationId
    ? (FOUNDATION_BY_ID.get(selectedFoundationId) ?? null)
    : null;

  const activeLexemeId =
    selectedFoundationId ?? selectedVerbId ?? selectedNounId ?? selectedAdjectiveId ?? null;

  const courseProps = {
    activeUnitId: settings.activeUnitId,
    activeStep: settings.activeUnitStep,
    exerciseProgress: settings.unitExerciseProgress,
    completedUnitIds: settings.completedUnitIds,
    sidebarOpen,
    selectedLexemeId: activeLexemeId,
    showDots: settings.showSyllableDots,
    zeroTranslationMode: settings.zeroTranslationMode,
    locale,
    onSelectUnit: selectUnit,
    onChangeStep: setUnitStep,
    onUpdateExerciseProgress: updateUnitExerciseProgress,
    onCompleteUnit: completeUnit,
    onToggleZeroTranslation: () =>
      updateSettings({ zeroTranslationMode: !settings.zeroTranslationMode }),
    onOpenGrammarModule: selectGrammarModule,
    onOpenRootInTree: openRootInTree,
    onInspectLexeme: focusLexemeInInspectorOnly,
    onPlayAudio: playGerman,
  };

  const inspectorProps = {
    selectedVerb,
    selectedNoun,
    selectedAdjective,
    selectedFoundation,
    contextGuide: inspectorContextGuide,
    locale,
    showDots: settings.showSyllableDots,
    showVowelLength: settings.showVowelLength,
    onSelectVerb: selectVerb,
    onClearLexemeForGuide: clearSelectedLexemes,
    onSelectUnit: selectUnit,
    onOpenGrammarModule: selectGrammarModule,
    onInspectSampleLexeme: focusLexemeInInspectorOnly,
    onOpenCornelsenTopic: selectCornelsen,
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
    courseProps,
    morphologyProps,
    nounsProps,
    casesProps,
    cornelsenProps,
    inspectorProps,
    settingsProps,
    nativeHost,
    activeStrand,
    morphView,
    activeCategoryId,
    selectedRootId,
    selectedVerbId,
    selectedNounId,
    selectedAdjectiveId,
    activeLexemeId,
    selectedVerb,
    selectedNoun,
    selectedAdjective,
    selectedFoundation,
    zoomStep,
    sidebarOpen,
    inspectorOpen,
    settingsOpen,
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
    setSettingsOpen,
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
