import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CORNELSEN_TOPICS,
  NOUN_ENTRIES,
  VERB_CATEGORIES,
  VERB_ROOTS,
  type CefrLevel,
} from "@helle/corpus";
import {
  createBrowserOrNativeDriver,
  createDefaultSnapshot,
  exportCorpusAndProgressToCsv,
  type HelleDatabaseSnapshot,
  type LearnerSettings,
} from "@helle/db";
import { BerlinWorkspace } from "@helle/feature-berlin";
import { FluencyWorkspace } from "@helle/feature-fluency";
import { MorphologyInspector, MorphologyWorkspace } from "@helle/feature-morphology";
import { PracticeWorkspace } from "@helle/feature-practice";
import {
  MORPHOLOGY_VIEWS,
  STRAND_IDS,
  translate,
  type MorphologyViewId,
  type StrandId,
} from "@helle/i18n";
import {
  computeBerlinCoverage,
  createInitialFsrsRecord,
  recordConfusionEvent,
  reviewFsrsRecord,
  seedCalibrationPriors,
} from "@helle/learning-engine";
import { speakGermanWithSyllables } from "@helle/platform";
import { SfIcon } from "@helle/ui";
import { QuickJumpModal, SettingsModal } from "./Overlays";

const driver = createBrowserOrNativeDriver();

export function App(): React.ReactElement {
  const [db, setDb] = useState<HelleDatabaseSnapshot>(
    () => driver.load() ?? createDefaultSnapshot(),
  );
  const [activeStrand, setActiveStrand] = useState<StrandId>(STRAND_IDS.MORPHOLOGY);
  const [morphView, setMorphView] = useState<MorphologyViewId>(MORPHOLOGY_VIEWS.TREE);
  const [activeCategoryId, setActiveCategoryId] = useState<string | "ALL">("ALL");
  const [selectedRootId, setSelectedRootId] = useState<string>("root_v_kommen");
  const [selectedVerbId, setSelectedVerbId] = useState<string | null>("lex_v_ankommen_01");
  const [selectedNounId, setSelectedNounId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const canvasRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.scrollTop = 0;
    }
  }, [activeStrand, morphView, selectedRootId]);

  const { settings } = db;
  const locale = settings.uiLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.style.setProperty(
      "--helle-glass-alpha",
      (settings.glassOpacityPercent / 100).toFixed(2),
    );
    document.documentElement.style.setProperty(
      "--german-font-floor",
      `${settings.germanFontFloorPx}px`,
    );
    driver.save(db);
  }, [db, locale, settings.theme, settings.glassOpacityPercent, settings.germanFontFloorPx]);

  const allVerbs = useMemo(() => VERB_ROOTS.flatMap((r) => r.derivatives), []);
  const selectedVerb = useMemo(
    () => allVerbs.find((v) => v.id === selectedVerbId) ?? null,
    [allVerbs, selectedVerbId],
  );
  const selectedNoun = useMemo(
    () => NOUN_ENTRIES.find((n) => n.id === selectedNounId) ?? null,
    [selectedNounId],
  );

  const coverage = useMemo(() => computeBerlinCoverage(Object.values(db.cards)), [db.cards]);

  const playAudio = useCallback(
    (germanText: string, syllables?: string) => {
      const segs = (syllables ?? germanText).split(/[·\s]+/).filter(Boolean);
      speakGermanWithSyllables(germanText, segs, settings.audioSpeed);
    },
    [settings.audioSpeed],
  );

  const updateSettings = useCallback((patch: Partial<LearnerSettings>) => {
    setDb((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const handleExportCsv = useCallback(() => {
    const csv = exportCorpusAndProgressToCsv(db);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "helle-german-progress.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [db]);

  // Global macOS keyboard shortcuts & native Swift Menu Bar bridge
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent): void {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key === ",") {
        e.preventDefault();
        setSettingsOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "1") {
        e.preventDefault();
        setActiveStrand(STRAND_IDS.MORPHOLOGY);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "2") {
        e.preventDefault();
        setActiveStrand(STRAND_IDS.BERLIN);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "3") {
        e.preventDefault();
        setActiveStrand(STRAND_IDS.PRACTICE);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "4") {
        e.preventDefault();
        setActiveStrand(STRAND_IDS.FLUENCY);
      } else if (e.key === "Escape") {
        setCmdkOpen(false);
        setSettingsOpen(false);
      }
    }

    function onNativeMenuCommand(ev: Event): void {
      const cmd = (ev as CustomEvent<string>).detail;
      if (cmd === "toggleSidebar") setSidebarOpen((v) => !v);
      else if (cmd === "toggleInspector") setInspectorOpen((v) => !v);
      else if (cmd === "openSettings") setSettingsOpen(true);
      else if (cmd === "openSearch") setCmdkOpen(true);
      else if (cmd === "exportCsv") handleExportCsv();
      else if (cmd === "strand1") setActiveStrand(STRAND_IDS.MORPHOLOGY);
      else if (cmd === "strand2") setActiveStrand(STRAND_IDS.BERLIN);
      else if (cmd === "strand3") setActiveStrand(STRAND_IDS.PRACTICE);
      else if (cmd === "strand4") setActiveStrand(STRAND_IDS.FLUENCY);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("helle:command", onNativeMenuCommand);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("helle:command", onNativeMenuCommand);
    };
  }, [handleExportCsv]);

  function handleCalibration(knownIds: string[]): void {
    const seeded = seedCalibrationPriors(knownIds, (id) => {
      const found = allVerbs.find((v) => v.id === id);
      return found?.cefr ?? "A1";
    });
    setDb((prev) => {
      const nextCards = { ...prev.cards };
      for (const rec of seeded) {
        nextCards[rec.lexemeId] = rec;
      }
      return {
        ...prev,
        settings: { ...prev.settings, calibrationCompleted: true },
        cards: nextCards,
      };
    });
  }

  function handleGradeCard(lexemeId: string, grade: 1 | 2 | 3 | 4, latencyMs: number): void {
    setDb((prev) => {
      const cur = prev.cards[lexemeId] ?? createInitialFsrsRecord(lexemeId);
      const updated = reviewFsrsRecord(cur, grade, latencyMs);
      const nextConfusions =
        grade === 1 ? recordConfusionEvent(prev.confusions, lexemeId) : prev.confusions;
      return {
        ...prev,
        cards: { ...prev.cards, [lexemeId]: updated },
        confusions: nextConfusions,
      };
    });
  }

  const isNativeHost = Boolean(
    (globalThis as unknown as { helleNativeStatus?: unknown }).helleNativeStatus,
  );

  return (
    <div
      className="helle-window"
      data-sidebar={sidebarOpen ? "open" : "collapsed"}
      data-inspector={inspectorOpen ? "open" : "collapsed"}
    >
      {/* Leading Floating Liquid Glass Sidebar */}
      <aside className="helle-sidebar" aria-label="Navigation">
        {isNativeHost ? <div className="helle-sidebar-traffic-spacer" /> : null}

        <div
          style={{
            padding: "4px 10px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <strong style={{ fontSize: 17, fontWeight: 700 }}>{translate(locale, "app.name")}</strong>
          <span style={{ fontSize: 11, color: "var(--ink-tertiary)", fontWeight: 600 }}>
            {coverage.spokenCoveragePercent} %
          </span>
        </div>

        <div className="helle-sidebar-group-title">{translate(locale, "nav.section.strands")}</div>
        {[
          { id: STRAND_IDS.MORPHOLOGY, icon: "point.3.connected.trianglepath" },
          { id: STRAND_IDS.BERLIN, icon: "tram" },
          { id: STRAND_IDS.PRACTICE, icon: "checkmark.seal" },
          { id: STRAND_IDS.FLUENCY, icon: "waveform" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className="helle-nav-item"
            data-active={activeStrand === item.id}
            aria-current={activeStrand === item.id ? "page" : undefined}
            onClick={() => setActiveStrand(item.id)}
          >
            <span className="helle-nav-icon">
              <SfIcon name={item.icon} />
            </span>
            <span style={{ fontSize: 13 }}>{translate(locale, item.id)}</span>
          </button>
        ))}

        <div className="helle-sidebar-group-title">
          {translate(locale, "nav.section.categories")}
        </div>
        <button
          type="button"
          className="helle-nav-item"
          data-active={activeCategoryId === "ALL" && settings.activeCornelsenTopicId === "ALL"}
          onClick={() => {
            setActiveStrand(STRAND_IDS.MORPHOLOGY);
            setActiveCategoryId("ALL");
            updateSettings({ activeCornelsenTopicId: "ALL" });
          }}
        >
          <span className="helle-nav-icon">
            <SfIcon name="square.grid.2x2" />
          </span>
          <span>Toutes les racines ({VERB_ROOTS.length})</span>
        </button>
        {VERB_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="helle-nav-item"
            data-active={activeCategoryId === cat.id}
            onClick={() => {
              setActiveStrand(STRAND_IDS.MORPHOLOGY);
              setActiveCategoryId(cat.id);
              const firstRoot = cat.rootIds[0];
              if (firstRoot) setSelectedRootId(firstRoot);
            }}
          >
            <span className="helle-nav-icon">
              <SfIcon name={cat.iconName} />
            </span>
            <span
              style={{
                flex: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {cat.label[locale]}
            </span>
            <span style={{ fontSize: 11, color: "var(--ink-tertiary)" }}>{cat.rootIds.length}</span>
          </button>
        ))}

        <div className="helle-sidebar-group-title">
          {translate(locale, "nav.section.cornelsen")}
        </div>
        {CORNELSEN_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className="helle-nav-item"
            data-active={settings.activeCornelsenTopicId === topic.id}
            onClick={() => {
              const nextTopic = settings.activeCornelsenTopicId === topic.id ? "ALL" : topic.id;
              updateSettings({ activeCornelsenTopicId: nextTopic });
              setActiveStrand(STRAND_IDS.MORPHOLOGY);
            }}
          >
            <span className="helle-nav-icon">
              <SfIcon name="book.closed" />
            </span>
            <span
              style={{
                fontSize: 12,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {topic.chapterCode}
            </span>
          </button>
        ))}
      </aside>

      {/* Center Stage Column: Unified 3-Group Liquid Glass Toolbar + Matte Paper Canvas */}
      <div className="helle-stage-column">
        <header className="helle-toolbar">
          {/* Group 1 (Leading): Icon-only nav capsule + Inline Title */}
          <div className="helle-toolbar-leading">
            <div className="helle-glass-capsule">
              <button
                type="button"
                className="helle-icon-btn"
                data-active={sidebarOpen}
                title={translate(locale, "toolbar.sidebar.toggle")}
                aria-label={translate(locale, "toolbar.sidebar.toggle")}
                onClick={() => setSidebarOpen((v) => !v)}
              >
                <SfIcon name="sidebar.left" />
              </button>
            </div>
            <div className="helle-inline-title">
              <strong>{translate(locale, activeStrand)}</strong>
              <span>
                {translate(locale, "toolbar.coverage.label", {
                  unlocked: coverage.estimatedUnlockedFamilies,
                })}
              </span>
            </div>
          </div>

          {/* Group 2 (Center): Text-only Segmented Control Capsule */}
          {activeStrand === STRAND_IDS.MORPHOLOGY ? (
            <div className="helle-glass-capsule" role="group" aria-label="Morphology view mode">
              {[
                MORPHOLOGY_VIEWS.TREE,
                MORPHOLOGY_VIEWS.COMPASS,
                MORPHOLOGY_VIEWS.MATRIX,
                MORPHOLOGY_VIEWS.NOUNS,
                MORPHOLOGY_VIEWS.CASES,
              ].map((vId) => (
                <button
                  key={vId}
                  type="button"
                  className="helle-segmented-btn"
                  aria-pressed={morphView === vId}
                  onClick={() => setMorphView(vId)}
                >
                  {translate(locale, vId)}
                </button>
              ))}
            </div>
          ) : (
            <div className="helle-glass-capsule" role="group" aria-label="CEFR filter">
              {(["ALL", "A1", "A2", "B1", "B2", "C1"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className="helle-segmented-btn"
                  aria-pressed={settings.activeCefrFilter === lvl}
                  onClick={() => updateSettings({ activeCefrFilter: lvl as CefrLevel | "ALL" })}
                >
                  {lvl === "ALL" ? "A1-C1" : lvl}
                </button>
              ))}
            </div>
          )}

          {/* Group 3 (Trailing): Pure Icon-Only Action Capsule */}
          <div className="helle-toolbar-trailing">
            <div className="helle-glass-capsule">
              <button
                type="button"
                className="helle-icon-btn"
                data-active={settings.audioSpeed === 0.8}
                title={
                  settings.audioSpeed === 1.0
                    ? translate(locale, "toolbar.audio.normal")
                    : translate(locale, "toolbar.audio.slow")
                }
                aria-label="Toggle audio speed"
                onClick={() =>
                  updateSettings({ audioSpeed: settings.audioSpeed === 1.0 ? 0.8 : 1.0 })
                }
              >
                <SfIcon name="speaker.wave.2" />
              </button>
              <button
                type="button"
                className="helle-icon-btn"
                title={translate(locale, "toolbar.search.placeholder")}
                aria-label="Quick search"
                onClick={() => setCmdkOpen(true)}
              >
                <SfIcon name="magnifyingglass" />
              </button>
              <button
                type="button"
                className="helle-icon-btn"
                title={translate(locale, "toolbar.settings")}
                aria-label="Settings"
                onClick={() => setSettingsOpen(true)}
              >
                <SfIcon name="gearshape" />
              </button>
              <button
                type="button"
                className="helle-icon-btn"
                data-active={inspectorOpen}
                title={translate(locale, "toolbar.inspector.toggle")}
                aria-label={translate(locale, "toolbar.inspector.toggle")}
                onClick={() => setInspectorOpen((v) => !v)}
              >
                <SfIcon name="sidebar.right" />
              </button>
            </div>
          </div>
        </header>

        <main ref={canvasRef} className="helle-canvas">
          {activeStrand === STRAND_IDS.MORPHOLOGY ? (
            <MorphologyWorkspace
              activeView={morphView}
              activeCategoryId={activeCategoryId}
              activeCefr={settings.activeCefrFilter}
              activeCornelsenTopicId={settings.activeCornelsenTopicId}
              selectedRootId={selectedRootId}
              selectedVerbId={selectedVerbId}
              selectedNounId={selectedNounId}
              locale={locale}
              showDots={settings.showSyllableDots}
              coverage={coverage}
              onSelectRoot={(rId) => {
                setSelectedRootId(rId);
                const firstVerb = VERB_ROOTS.find((r) => r.id === rId)?.derivatives[0];
                if (firstVerb) {
                  setSelectedVerbId(firstVerb.id);
                  setSelectedNounId(null);
                }
              }}
              onSelectVerb={(vId) => {
                setSelectedVerbId(vId);
                setSelectedNounId(null);
                if (!inspectorOpen) setInspectorOpen(true);
              }}
              onSelectNoun={(nId) => {
                setSelectedNounId(nId);
                setSelectedVerbId(null);
                if (!inspectorOpen) setInspectorOpen(true);
              }}
              onPlayAudio={playAudio}
            />
          ) : null}

          {activeStrand === STRAND_IDS.BERLIN ? (
            <BerlinWorkspace
              locale={locale}
              activeCefr={settings.activeCefrFilter}
              knownLexemeIds={Object.keys(db.cards)}
              preferOllama={settings.aiMode === "LOCAL_OLLAMA"}
              onInspectLexeme={(lexId) => {
                if (lexId.startsWith("lex_n_")) {
                  setSelectedNounId(lexId);
                  setSelectedVerbId(null);
                } else {
                  const verb = allVerbs.find((v) => v.id === lexId);
                  if (verb) {
                    setSelectedRootId(verb.rootId);
                    setSelectedVerbId(verb.id);
                    setSelectedNounId(null);
                  }
                }
                if (!inspectorOpen) setInspectorOpen(true);
              }}
              onPlayAudio={(txt) => playAudio(txt)}
            />
          ) : null}

          {activeStrand === STRAND_IDS.PRACTICE ? (
            <PracticeWorkspace
              locale={locale}
              calibrationCompleted={settings.calibrationCompleted}
              cards={db.cards}
              confusions={db.confusions}
              onCompleteCalibration={handleCalibration}
              onGradeCard={handleGradeCard}
              onPlayAudio={(txt) => playAudio(txt)}
            />
          ) : null}

          {activeStrand === STRAND_IDS.FLUENCY ? (
            <FluencyWorkspace locale={locale} audioSpeed={settings.audioSpeed} />
          ) : null}
        </main>
      </div>

      {/* Trailing 1pt Inspector Split Pane */}
      <aside className="helle-inspector" aria-label="Inspector">
        {inspectorOpen ? (
          <MorphologyInspector
            selectedVerb={selectedVerb}
            selectedNoun={selectedNoun}
            locale={locale}
            showDots={settings.showSyllableDots}
            onPlayAudio={playAudio}
          />
        ) : null}
      </aside>

      {cmdkOpen ? (
        <QuickJumpModal
          locale={locale}
          onClose={() => setCmdkOpen(false)}
          onJumpVerb={(rootId, verbId) => {
            setActiveStrand(STRAND_IDS.MORPHOLOGY);
            setMorphView(MORPHOLOGY_VIEWS.TREE);
            setSelectedRootId(rootId);
            setSelectedVerbId(verbId);
            setSelectedNounId(null);
          }}
          onJumpNoun={(nounId) => {
            setActiveStrand(STRAND_IDS.MORPHOLOGY);
            setMorphView(MORPHOLOGY_VIEWS.NOUNS);
            setSelectedNounId(nounId);
            setSelectedVerbId(null);
          }}
          onJumpCornelsen={(topicId) => {
            updateSettings({ activeCornelsenTopicId: topicId });
            setActiveStrand(STRAND_IDS.MORPHOLOGY);
            setMorphView(MORPHOLOGY_VIEWS.TREE);
          }}
        />
      ) : null}

      {settingsOpen ? (
        <SettingsModal
          settings={settings}
          onUpdate={updateSettings}
          onExportCsv={handleExportCsv}
          onClose={() => setSettingsOpen(false)}
        />
      ) : null}
    </div>
  );
}
