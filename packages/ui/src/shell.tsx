import React, { useEffect, useMemo, useState } from "react";
import {
  CEFR_LEVELS,
  CORNELSEN_TOPICS,
  COURSE_UNITS,
  GRAMMAR_THEORY_MODULES,
  searchCorpus,
  VERB_CATEGORIES,
  VERB_ROOTS,
  type CefrLevel,
  type CornelsenTopic,
  type CorpusSearchResult,
} from "@helle/corpus";
import {
  CORNELSEN_VOLUME_FILTERS,
  HELLE_APP_VERSION,
  LEARNING_STRAND_ORDER,
  LOCALE_BADGE_CODE,
  MORPHOLOGY_VIEW_ORDER,
  REFERENCE_STRAND_ORDER,
  STRAND_IDS,
  translate,
  UPDATE_STATUS_CODES,
  type CornelsenVolumeFilter,
  type MorphologyViewId,
  type StrandId,
  type UiLocale,
  type UpdateStatusCode,
} from "@helle/i18n";
import { resolveCategoryIconName, SfIcon, type SfIconName } from "./icons";
import { MacSegmentedControl, MacSwitch } from "./primitives";

const STRAND_ICONS: Readonly<Record<StrandId, SfIconName>> = {
  STRAND_COURSE: "safari.compass",
  STRAND_GRAMMAR: "sparkles",
  STRAND_MORPHOLOGY: "point.3.connected.trianglepath",
  STRAND_NOUNS: "square.stack.3d.up",
  STRAND_CASES: "arrow.triangle.turn.up.right.diamond",
  STRAND_CORNELSEN: "book.closed",
  STRAND_BERLIN: "tram",
  STRAND_PRACTICE: "checkmark.seal",
  STRAND_FLUENCY: "waveform",
  STRAND_SETTINGS: "gearshape",
};

const WINDOW_RESIZE_PERIMETER_PX = 5;
const TITLEBAR_DOUBLE_CLICK_MAX_Y_PX = 72;
const WINDOW_CHROME_INTERACTIVE_SELECTOR = [
  "button",
  "input",
  "select",
  "textarea",
  "a",
  "label",
  "summary",
  '[role="button"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="menuitem"]',
  '[role="option"]',
  '[role="separator"]',
  '[role="slider"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[contenteditable="true"]',
  ".helle-glass-capsule",
  ".helle-split-handle",
  "[data-no-drag]",
].join(", ");

function resolvePointerElement(target: EventTarget | null): Element | null {
  if (!target) return null;
  if (target instanceof Element) return target;
  if (target instanceof Node) return target.parentElement;
  return null;
}

function isWindowChromeDragCandidate(ev: React.MouseEvent<HTMLElement>): boolean {
  if (ev.button !== 0 || ev.defaultPrevented || typeof window === "undefined") {
    return false;
  }
  if (document.documentElement.dataset.fullscreen === "true") {
    return false;
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (
    vw <= WINDOW_RESIZE_PERIMETER_PX * 2 ||
    vh <= WINDOW_RESIZE_PERIMETER_PX * 2 ||
    ev.clientX <= WINDOW_RESIZE_PERIMETER_PX ||
    ev.clientX >= vw - WINDOW_RESIZE_PERIMETER_PX ||
    ev.clientY <= WINDOW_RESIZE_PERIMETER_PX ||
    ev.clientY >= vh - WINDOW_RESIZE_PERIMETER_PX
  ) {
    return false;
  }
  const el = resolvePointerElement(ev.target);
  if (!el || el.closest(WINDOW_CHROME_INTERACTIVE_SELECTOR)) {
    return false;
  }
  return Boolean(el.closest('[data-window-drag="true"]'));
}

function shouldZoomWindowOnChromeDoubleClick(ev: React.MouseEvent<HTMLElement>): boolean {
  if (!isWindowChromeDragCandidate(ev)) {
    return false;
  }
  const el = resolvePointerElement(ev.target);
  if (!el) return false;
  if (el.closest('[data-window-zoom="true"]')) {
    return true;
  }
  return ev.clientY <= TITLEBAR_DOUBLE_CLICK_MAX_Y_PX;
}

export interface HelleShellSettingsView {
  uiLocale: UiLocale;
  theme: "paper-light" | "slate-dark";
  glassOpacityPercent: number;
  germanFontFloorPx: number;
  showSyllableDots: boolean;
  showVowelLength: boolean;
  zeroTranslationMode: boolean;
  autoCheckUpdates: boolean;
  dismissedUpdateVersion?: string;
  audioSpeed: 0.8 | 1.0;
  activeCefrFilter: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  aiMode: "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN";
}

export function HelleWindowShell({
  locale,
  isNativeHost,
  sidebarOpen,
  inspectorOpen,
  settingsOpen = false,
  activeStrand,
  morphView,
  activeUnitId = "unit_01_sounds_greetings",
  activeGrammarModuleId = "mod_msl_sounds",
  completedUnitIds = [],
  activeCategoryId,
  activeCefrFilter,
  activeCornelsenTopicId,
  cornelsenVolumeFilter = "ALL",
  calibrationCompleted = true,
  toolbarSubtitle,
  audioSpeed,
  estimatedUnlockedFamilies,
  targetFamilies,
  onToggleSidebar,
  onToggleInspector,
  onResizeSidebar,
  onResetSidebarWidth,
  onResizeInspector,
  onResetInspectorWidth,
  onSelectStrand,
  onSelectMorphView,
  onSelectUnit,
  onSelectGrammarModule,
  onSelectCategory,
  onSelectCefr,
  onSelectCornelsen,
  onSelectCornelsenVolume,
  onToggleAudioSpeed,
  onOpenSearch,
  onOpenSettings,
  appVersion = HELLE_APP_VERSION,
  updateStatus = UPDATE_STATUS_CODES.IDLE,
  latestVersion = HELLE_APP_VERSION,
  showUpdateBanner = false,
  onOpenReleaseDownload,
  onDismissUpdateBanner,
  onNativeWindowDrag,
  canvasRef,
  inspectorContent,
  children,
}: {
  locale: UiLocale;
  isNativeHost: boolean;
  sidebarOpen: boolean;
  inspectorOpen: boolean;
  settingsOpen?: boolean;
  activeStrand: StrandId;
  morphView: MorphologyViewId;
  activeUnitId?: string;
  activeGrammarModuleId?: string;
  completedUnitIds?: readonly string[];
  activeCategoryId: string | "ALL";
  activeCefrFilter: CefrLevel | "ALL";
  activeCornelsenTopicId: string | "ALL";
  cornelsenVolumeFilter?: CornelsenVolumeFilter;
  calibrationCompleted?: boolean;
  toolbarSubtitle?: string;
  audioSpeed: 0.8 | 1.0;
  spokenCoveragePercent?: number;
  estimatedUnlockedFamilies: number;
  targetFamilies: number;
  onToggleSidebar: () => void;
  onToggleInspector: () => void;
  onResizeSidebar?: (widthPx: number) => void;
  onResetSidebarWidth?: () => void;
  onResizeInspector?: (widthPx: number) => void;
  onResetInspectorWidth?: () => void;
  onSelectStrand: (strand: StrandId) => void;
  onSelectMorphView: (view: MorphologyViewId) => void;
  onSelectUnit?: (unitId: string) => void;
  onSelectGrammarModule?: (moduleId: string) => void;
  onSelectCategory: (categoryId: string | "ALL", firstRootId?: string) => void;
  onSelectCefr: (level: CefrLevel | "ALL") => void;
  onSelectCornelsen: (topic: CornelsenTopic | null) => void;
  onSelectCornelsenVolume?: (vol: CornelsenVolumeFilter) => void;
  onToggleAudioSpeed: () => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  appVersion?: string;
  updateStatus?: UpdateStatusCode;
  latestVersion?: string;
  showUpdateBanner?: boolean;
  onOpenReleaseDownload?: () => void;
  onDismissUpdateBanner?: () => void;
  onNativeWindowDrag?: (isDoubleClick: boolean) => void;
  canvasRef: React.RefObject<HTMLElement | null>;
  inspectorContent: React.ReactNode;
  children: React.ReactNode;
}): React.ReactElement {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [cornelsenOpen, setCornelsenOpen] = useState(true);
  const [draggingEdge, setDraggingEdge] = useState<"sidebar" | "inspector" | null>(null);
  const showCefrToolbarFilter =
    activeStrand === STRAND_IDS.NOUNS ||
    activeStrand === STRAND_IDS.BERLIN ||
    (activeStrand === STRAND_IDS.PRACTICE && calibrationCompleted);

  const fallbackSubtitle = translate(locale, "toolbar.coverage.label", {
    unlocked: estimatedUnlockedFamilies,
    target: targetFamilies,
  });

  function beginColumnDrag(
    edge: "sidebar" | "inspector",
    ev: React.MouseEvent<HTMLDivElement>,
  ): void {
    ev.preventDefault();
    setDraggingEdge(edge);
    document.documentElement.dataset.resizing = "col";

    const onMove = (moveEv: MouseEvent): void => {
      if (edge === "sidebar") {
        if (moveEv.clientX < 120) {
          if (sidebarOpen) onToggleSidebar();
          return;
        }
        onResizeSidebar?.(moveEv.clientX);
      } else {
        const rightWidth = window.innerWidth - moveEv.clientX;
        if (rightWidth < 160) {
          if (inspectorOpen) onToggleInspector();
          return;
        }
        onResizeInspector?.(rightWidth);
      }
    };

    const onUp = (): void => {
      setDraggingEdge(null);
      delete document.documentElement.dataset.resizing;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  return (
    <div
      className="helle-window"
      data-native={isNativeHost ? "true" : "false"}
      data-sidebar={sidebarOpen ? "open" : "collapsed"}
      data-inspector={inspectorOpen ? "open" : "collapsed"}
      onMouseDown={(ev) => {
        if (ev.detail === 1 && isWindowChromeDragCandidate(ev)) {
          onNativeWindowDrag?.(false);
        }
      }}
      onDoubleClick={(ev) => {
        if (shouldZoomWindowOnChromeDoubleClick(ev)) {
          onNativeWindowDrag?.(true);
        }
      }}
    >
      <aside
        className="helle-sidebar"
        aria-label={translate(locale, "nav.aria")}
        data-window-drag="true"
      >
        {isNativeHost ? (
          <div
            className="helle-sidebar-traffic-spacer"
            data-window-drag="true"
            data-window-zoom="true"
          />
        ) : null}

        <div className="helle-sidebar-brand" data-window-drag="true" data-window-zoom="true">
          <strong className="helle-sidebar-brand-name">{translate(locale, "app.name")}</strong>
          <span className="helle-meta-caption">v{appVersion}</span>
        </div>

        <div className="helle-sidebar-scroll">
          <div className="helle-sidebar-group-title">
            {translate(locale, "nav.section.strands")}
          </div>
          {LEARNING_STRAND_ORDER.map((strandId) => (
            <React.Fragment key={strandId}>
              <button
                type="button"
                className="helle-nav-item"
                data-primary-strand="true"
                data-active={activeStrand === strandId}
                aria-current={activeStrand === strandId ? "page" : undefined}
                onClick={() => onSelectStrand(strandId)}
              >
                <span className="helle-nav-icon">
                  <SfIcon name={STRAND_ICONS[strandId]} />
                </span>
                <span className="helle-nav-label">{translate(locale, strandId)}</span>
              </button>

              {strandId === STRAND_IDS.COURSE && activeStrand === STRAND_IDS.COURSE ? (
                <div className="helle-sidebar-sublist" data-testid="sidebar-sublist-course">
                  <div className="helle-sidebar-group-title">
                    {translate(locale, "nav.section.courseA1A2")}
                  </div>
                  {COURSE_UNITS.filter((u) => u.track === "FOUNDATION_A1_A2").map((u) => {
                    const done = completedUnitIds.includes(u.id);
                    return (
                      <button
                        key={u.id}
                        type="button"
                        className="helle-nav-item"
                        data-active={activeUnitId === u.id}
                        onClick={() => onSelectUnit?.(u.id)}
                      >
                        <span className="helle-nav-count">{done ? "✓" : `U${u.unitNumber}`}</span>
                        <span className="helle-nav-label">{u.title[locale]}</span>
                      </button>
                    );
                  })}

                  <div className="helle-sidebar-group-title">
                    {translate(locale, "nav.section.courseB1B2")}
                  </div>
                  {COURSE_UNITS.filter((u) => u.track === "EXTENSION_B1_B2").map((u) => {
                    const done = completedUnitIds.includes(u.id);
                    return (
                      <button
                        key={u.id}
                        type="button"
                        className="helle-nav-item"
                        data-active={activeUnitId === u.id}
                        onClick={() => onSelectUnit?.(u.id)}
                      >
                        <span className="helle-nav-count">{done ? "✓" : `U${u.unitNumber}`}</span>
                        <span className="helle-nav-label">{u.title[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {strandId === STRAND_IDS.GRAMMAR && activeStrand === STRAND_IDS.GRAMMAR ? (
                <div className="helle-sidebar-sublist" data-testid="sidebar-sublist-grammar">
                  <div className="helle-sidebar-group-title">
                    {translate(locale, "nav.section.grammarModules")}
                  </div>
                  {GRAMMAR_THEORY_MODULES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="helle-nav-item"
                      data-active={activeGrammarModuleId === m.id}
                      onClick={() => onSelectGrammarModule?.(m.id)}
                    >
                      <span className="helle-nav-count">{m.cefr}</span>
                      <span className="helle-nav-label">{m.title[locale]}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </React.Fragment>
          ))}

          <div className="helle-sidebar-group-title">
            {translate(locale, "nav.section.reference")}
          </div>
          {REFERENCE_STRAND_ORDER.map((strandId) => (
            <React.Fragment key={strandId}>
              <button
                type="button"
                className="helle-nav-item"
                data-primary-strand="true"
                data-active={activeStrand === strandId}
                aria-current={activeStrand === strandId ? "page" : undefined}
                onClick={() => onSelectStrand(strandId)}
              >
                <span className="helle-nav-icon">
                  <SfIcon name={STRAND_ICONS[strandId]} />
                </span>
                <span className="helle-nav-label">{translate(locale, strandId)}</span>
              </button>

              {strandId === STRAND_IDS.MORPHOLOGY && activeStrand === STRAND_IDS.MORPHOLOGY ? (
                <div className="helle-sidebar-sublist" data-testid="sidebar-sublist-morphology">
                  <button
                    type="button"
                    className="helle-sidebar-group-header"
                    aria-expanded={categoriesOpen}
                    onClick={() => setCategoriesOpen((v) => !v)}
                  >
                    <span>{translate(locale, "nav.section.categories")}</span>
                    <SfIcon name={categoriesOpen ? "chevron.down" : "chevron.right"} size={12} />
                  </button>

                  {categoriesOpen ? (
                    <>
                      <button
                        type="button"
                        className="helle-nav-item"
                        data-active={activeCategoryId === "ALL"}
                        onClick={() => onSelectCategory("ALL")}
                      >
                        <span className="helle-nav-icon">
                          <SfIcon name="square.grid.2x2" />
                        </span>
                        <span className="helle-nav-label">
                          {translate(locale, "nav.allRoots", { count: VERB_ROOTS.length })}
                        </span>
                      </button>
                      {VERB_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          className="helle-nav-item"
                          data-active={activeCategoryId === cat.id}
                          onClick={() => onSelectCategory(cat.id, cat.rootIds[0])}
                        >
                          <span className="helle-nav-icon">
                            <SfIcon name={resolveCategoryIconName(cat.iconName)} />
                          </span>
                          <span className="helle-nav-label">{cat.label[locale]}</span>
                          <span className="helle-nav-count">{cat.rootIds.length}</span>
                        </button>
                      ))}
                    </>
                  ) : null}
                </div>
              ) : null}

              {strandId === STRAND_IDS.CORNELSEN && activeStrand === STRAND_IDS.CORNELSEN ? (
                <div className="helle-sidebar-sublist" data-testid="sidebar-sublist-cornelsen">
                  <button
                    type="button"
                    className="helle-sidebar-group-header"
                    aria-expanded={cornelsenOpen}
                    onClick={() => setCornelsenOpen((v) => !v)}
                  >
                    <span>{translate(locale, "nav.section.cornelsen")}</span>
                    <SfIcon name={cornelsenOpen ? "chevron.down" : "chevron.right"} size={12} />
                  </button>

                  {cornelsenOpen
                    ? CORNELSEN_TOPICS.filter(
                        (t) =>
                          cornelsenVolumeFilter === "ALL" || t.volume === cornelsenVolumeFilter,
                      ).map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          className="helle-nav-item"
                          data-active={activeCornelsenTopicId === topic.id}
                          onClick={() => onSelectCornelsen(topic)}
                        >
                          <span className="helle-nav-icon">
                            <SfIcon name="book.closed" />
                          </span>
                          <span className="helle-nav-label-stack">
                            <span className="helle-nav-label-main">{topic.shortTitle[locale]}</span>
                            <span className="helle-nav-label-sub">{topic.chapterCode}</span>
                          </span>
                        </button>
                      ))
                    : null}
                </div>
              ) : null}
            </React.Fragment>
          ))}
        </div>

        <div className="helle-sidebar-footer">
          <button
            type="button"
            className="helle-nav-item"
            data-primary-strand="true"
            data-active={settingsOpen}
            aria-expanded={settingsOpen}
            onClick={onOpenSettings}
          >
            <span className="helle-nav-icon">
              <SfIcon name="gearshape" />
            </span>
            <span className="helle-nav-label">{translate(locale, STRAND_IDS.SETTINGS)}</span>
            {updateStatus === UPDATE_STATUS_CODES.AVAILABLE ? (
              <span className="helle-tag-warn">↑ v{latestVersion}</span>
            ) : null}
            <span className="helle-tag-chip">{LOCALE_BADGE_CODE[locale]}</span>
          </button>
        </div>
      </aside>

      {sidebarOpen ? (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={translate(locale, "split.sidebar.aria")}
          tabIndex={0}
          className="helle-split-handle"
          data-edge="sidebar"
          data-dragging={draggingEdge === "sidebar" || undefined}
          data-testid="sidebar-resize-handle"
          onMouseDown={(ev) => beginColumnDrag("sidebar", ev)}
          onDoubleClick={() => onResetSidebarWidth?.()}
        />
      ) : null}

      <div className="helle-stage-column">
        <header className="helle-toolbar" data-window-drag="true" data-window-zoom="true">
          <div className="helle-toolbar-leading">
            <div className="helle-glass-capsule">
              <button
                type="button"
                className="helle-icon-btn"
                data-active={sidebarOpen}
                title={translate(locale, "toolbar.sidebar.toggle")}
                aria-label={translate(locale, "toolbar.sidebar.toggle")}
                onClick={onToggleSidebar}
              >
                <SfIcon name="sidebar.left" />
              </button>
            </div>
            <div className="helle-inline-title">
              <strong>{translate(locale, activeStrand)}</strong>
              <span>{toolbarSubtitle ?? fallbackSubtitle}</span>
            </div>
          </div>

          {activeStrand === STRAND_IDS.MORPHOLOGY ? (
            <div
              className="helle-glass-capsule"
              role="group"
              aria-label={translate(locale, "toolbar.viewMode.aria")}
            >
              {MORPHOLOGY_VIEW_ORDER.map((vId) => (
                <button
                  key={vId}
                  type="button"
                  className="helle-segmented-btn"
                  aria-pressed={morphView === vId}
                  onClick={() => onSelectMorphView(vId)}
                >
                  {translate(locale, vId)}
                </button>
              ))}
            </div>
          ) : activeStrand === STRAND_IDS.CORNELSEN ? (
            <div
              className="helle-glass-capsule"
              role="group"
              aria-label={translate(locale, "toolbar.cornelsenVolume.aria")}
            >
              {CORNELSEN_VOLUME_FILTERS.map((vol) => {
                const labelKey =
                  vol === "ALL"
                    ? "cornelsen.filter.all"
                    : vol === "A1-B1"
                      ? "cornelsen.filter.a1b1"
                      : "cornelsen.filter.b2c1";
                return (
                  <button
                    key={vol}
                    type="button"
                    className="helle-segmented-btn"
                    aria-pressed={cornelsenVolumeFilter === vol}
                    onClick={() => onSelectCornelsenVolume?.(vol)}
                  >
                    {translate(locale, labelKey)}
                  </button>
                );
              })}
            </div>
          ) : showCefrToolbarFilter ? (
            <div
              className="helle-glass-capsule"
              role="group"
              aria-label={translate(locale, "toolbar.cefrFilter.aria")}
            >
              {(["ALL", ...CEFR_LEVELS] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className="helle-segmented-btn"
                  aria-pressed={activeCefrFilter === lvl}
                  onClick={() => onSelectCefr(lvl)}
                >
                  {lvl === "ALL" ? translate(locale, "filter.allLevels") : lvl}
                </button>
              ))}
            </div>
          ) : (
            <div />
          )}

          <div className="helle-toolbar-trailing">
            <div className="helle-glass-capsule">
              <button
                type="button"
                className="helle-icon-btn"
                data-active={audioSpeed === 0.8}
                title={
                  audioSpeed === 1.0
                    ? translate(locale, "toolbar.audio.normal")
                    : translate(locale, "toolbar.audio.slow")
                }
                aria-label={translate(locale, "toolbar.audio.toggleAria")}
                onClick={onToggleAudioSpeed}
              >
                <SfIcon name="speaker.wave.2" />
              </button>
              <button
                type="button"
                className="helle-icon-btn"
                title={translate(locale, "toolbar.search.placeholder")}
                aria-label={translate(locale, "toolbar.search.aria")}
                onClick={onOpenSearch}
              >
                <SfIcon name="magnifyingglass" />
              </button>
              <button
                type="button"
                className="helle-icon-btn"
                data-active={inspectorOpen}
                title={translate(locale, "toolbar.inspector.toggle")}
                aria-label={translate(locale, "toolbar.inspector.toggle")}
                onClick={onToggleInspector}
              >
                <SfIcon name="sidebar.right" />
              </button>
            </div>
          </div>
        </header>

        {showUpdateBanner ? (
          <div className="helle-update-alert-bar" role="status" data-testid="update-alert-banner">
            <span className="helle-secondary-text">
              {translate(locale, "update.banner.message", {
                latest: latestVersion,
                current: appVersion,
              })}
            </span>
            <div className="helle-row-wrap">
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                data-testid="update-banner-download"
                onClick={onOpenReleaseDownload}
              >
                {translate(locale, "update.banner.download", { latest: latestVersion })}
              </button>
              <button
                type="button"
                className="helle-pill-btn"
                data-testid="update-banner-dismiss"
                onClick={onDismissUpdateBanner}
              >
                {translate(locale, "update.banner.dismiss")}
              </button>
            </div>
          </div>
        ) : null}

        <main ref={canvasRef} className="helle-canvas">
          {children}
        </main>
      </div>

      {inspectorOpen ? (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={translate(locale, "split.inspector.aria")}
          tabIndex={0}
          className="helle-split-handle"
          data-edge="inspector"
          data-dragging={draggingEdge === "inspector" || undefined}
          data-testid="inspector-resize-handle"
          onMouseDown={(ev) => beginColumnDrag("inspector", ev)}
          onDoubleClick={() => onResetInspectorWidth?.()}
        />
      ) : null}

      <aside className="helle-inspector" aria-label={translate(locale, "inspector.aria")}>
        {inspectorOpen ? (
          <>
            <div className="helle-inspector-topbar" data-window-drag="true" data-window-zoom="true">
              <span className="helle-inspector-topbar-title">
                {translate(locale, "inspector.headerTitle")}
              </span>
            </div>
            <div className="helle-inspector-body">{inspectorContent}</div>
          </>
        ) : null}
      </aside>
    </div>
  );
}

export function QuickJumpSpotlight({
  locale,
  onClose,
  onSelectResult,
}: {
  locale: UiLocale;
  onClose: () => void;
  onSelectResult: (hit: CorpusSearchResult) => void;
}): React.ReactElement {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchCorpus(query, locale, 16), [query, locale]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleKeyDown(ev: React.KeyboardEvent<HTMLInputElement>): void {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      );
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      const chosen = results[activeIndex];
      if (chosen) {
        onSelectResult(chosen);
        onClose();
      }
    }
  }

  function formatBadge(hit: CorpusSearchResult): string {
    if (hit.kind === "UNIT") return translate(locale, "cmdk.badge.unit", { cefr: hit.cefr });
    if (hit.kind === "GRAMMAR") return translate(locale, "cmdk.badge.grammar", { cefr: hit.cefr });
    if (hit.kind === "FOUNDATION")
      return translate(locale, "cmdk.badge.foundation", { cefr: hit.cefr });
    if (hit.kind === "VERB") return translate(locale, "cmdk.badge.verb", { cefr: hit.cefr });
    if (hit.kind === "NOUN") return translate(locale, "cmdk.badge.noun", { cefr: hit.cefr });
    if (hit.kind === "ADJECTIVE") return translate(locale, "cmdk.badge.adj", { cefr: hit.cefr });
    return translate(locale, "cmdk.badge.cornelsen", { volume: hit.volume ?? "A1-C1" });
  }

  return (
    <div
      className="helle-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={translate(locale, "cmdk.aria")}
      onClick={onClose}
    >
      <div className="helle-spotlight-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="helle-spotlight-bar">
          <SfIcon name="magnifyingglass" size={18} />
          <input
            type="text"
            autoFocus
            className="helle-spotlight-input"
            aria-label={translate(locale, "cmdk.aria")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={translate(locale, "cmdk.placeholder")}
          />
          <button
            type="button"
            className="helle-icon-btn"
            aria-label={translate(locale, "settings.close")}
            onClick={onClose}
          >
            <SfIcon name="xmark" size={14} />
          </button>
        </div>

        <div className="helle-spotlight-list" role="listbox">
          {results.length === 0 ? (
            <div className="helle-rail-empty">{translate(locale, "cmdk.empty")}</div>
          ) : (
            results.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                data-highlighted={idx === activeIndex}
                className="helle-spotlight-item"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onSelectResult(r);
                  onClose();
                }}
              >
                <div className="helle-stack-xs">
                  <strong lang="de">{r.titleDe}</strong>
                  <span className="helle-secondary-text">{r.subtitle}</span>
                </div>
                <span className="helle-meta-caption">{formatBadge(r)}</span>
              </button>
            ))
          )}
        </div>

        <div className="helle-spotlight-footer">{translate(locale, "cmdk.hint")}</div>
      </div>
    </div>
  );
}

export function SettingsWorkspace({
  settings,
  limits,
  appVersion = HELLE_APP_VERSION,
  updateStatus = UPDATE_STATUS_CODES.IDLE,
  latestVersion = HELLE_APP_VERSION,
  hasKeychainKey,
  apkgSummaryText,
  onUpdate,
  onCheckUpdates,
  onOpenReleaseDownload,
  onSaveKeychainKey,
  onClearKeychainKey,
  onImportApkgBytes,
  onExportCsv,
  onExportAnki,
  onOpenVoicePrefs,
  onClose,
}: {
  settings: HelleShellSettingsView;
  limits: {
    GLASS_OPACITY_MIN: number;
    GLASS_OPACITY_MAX: number;
    GERMAN_FONT_MIN_PX: number;
    GERMAN_FONT_MAX_PX: number;
  };
  appVersion?: string;
  updateStatus?: UpdateStatusCode;
  latestVersion?: string;
  hasKeychainKey: boolean;
  apkgSummaryText: string | null;
  onUpdate: (patch: Partial<HelleShellSettingsView>) => void;
  onCheckUpdates?: () => void;
  onOpenReleaseDownload?: () => void;
  onSaveKeychainKey: (key: string) => void;
  onClearKeychainKey: () => void;
  onImportApkgBytes: (bytes: Uint8Array) => void;
  onExportCsv: () => void;
  onExportAnki: () => void;
  onOpenVoicePrefs: () => void;
  onClose: () => void;
}): React.ReactElement {
  const locale = settings.uiLocale;
  const [apiKeyDraft, setApiKeyDraft] = useState("");

  async function handleFileSelect(ev: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = ev.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    onImportApkgBytes(new Uint8Array(buffer));
  }

  return (
    <div
      className="helle-modal-backdrop"
      data-testid="settings-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={translate(locale, "settings.title")}
      onClick={onClose}
    >
      <div
        className="helle-settings-sheet"
        data-testid="settings-modal-sheet"
        onClick={(ev) => ev.stopPropagation()}
      >
        <div className="helle-settings-header">
          <div>
            <h1 className="helle-page-title">{translate(locale, "settings.title")}</h1>
            <p className="helle-subtitle">{translate(locale, "settings.subtitle")}</p>
          </div>
          <div className="helle-settings-header-actions">
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              data-testid="settings-done-btn"
              onClick={onClose}
            >
              {translate(locale, "settings.done")}
            </button>
            <button
              type="button"
              className="helle-icon-btn"
              data-testid="settings-close-icon-btn"
              aria-label={translate(locale, "settings.close")}
              title={translate(locale, "settings.close")}
              onClick={onClose}
            >
              <SfIcon name="xmark" size={14} />
            </button>
          </div>
        </div>

        <div className="helle-settings-body">
          {/* Group 1: Source-Language Learning Profile (FR-QC vs EN-US) */}
          <section className="helle-stack-xs">
            <div className="helle-settings-group-title">
              {translate(locale, "settings.group.l1Profile")}
            </div>
            <div
              className="helle-l1-profile-grid"
              role="radiogroup"
              aria-label={translate(locale, "settings.group.l1Profile")}
            >
              <button
                type="button"
                role="radio"
                aria-checked={settings.uiLocale === "fr"}
                className="helle-l1-profile-card"
                onClick={() => onUpdate({ uiLocale: "fr" })}
              >
                <div className="helle-row-between">
                  <strong className="helle-section-title">
                    {translate(locale, "settings.l1.frTitle")}
                  </strong>
                  <span className="helle-tag-chip">{LOCALE_BADGE_CODE.fr}</span>
                </div>
                <span className="helle-secondary-text">
                  {translate(locale, "settings.l1.frDesc")}
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={settings.uiLocale === "en"}
                className="helle-l1-profile-card"
                onClick={() => onUpdate({ uiLocale: "en" })}
              >
                <div className="helle-row-between">
                  <strong className="helle-section-title">
                    {translate(locale, "settings.l1.enTitle")}
                  </strong>
                  <span className="helle-tag-chip">{LOCALE_BADGE_CODE.en}</span>
                </div>
                <span className="helle-secondary-text">
                  {translate(locale, "settings.l1.enDesc")}
                </span>
              </button>
            </div>
          </section>

          {/* Group 2: Appearance, Dyslexia Reading Surface, and Voice */}
          <section className="helle-stack-xs">
            <div className="helle-settings-group-title">
              {translate(locale, "settings.group.appearance")}
            </div>
            <div className="helle-settings-group">
              <div className="helle-settings-row">
                <span>{translate(locale, "settings.theme")}</span>
                <MacSegmentedControl
                  ariaLabel={translate(locale, "settings.theme")}
                  value={settings.theme}
                  options={[
                    { value: "paper-light", label: translate(locale, "settings.theme.light") },
                    { value: "slate-dark", label: translate(locale, "settings.theme.dark") },
                  ]}
                  onChange={(next) => onUpdate({ theme: next })}
                />
              </div>

              <div className="helle-settings-row">
                <span>{translate(locale, "settings.zeroTranslation")}</span>
                <MacSwitch
                  checked={settings.zeroTranslationMode}
                  ariaLabel={translate(locale, "settings.zeroTranslation")}
                  onChange={(next) => onUpdate({ zeroTranslationMode: next })}
                />
              </div>

              <div className="helle-settings-row">
                <span>{translate(locale, "settings.syllableDots")}</span>
                <MacSwitch
                  checked={settings.showSyllableDots}
                  ariaLabel={translate(locale, "settings.syllableDots")}
                  onChange={(next) => onUpdate({ showSyllableDots: next })}
                />
              </div>

              <div className="helle-settings-row">
                <span>{translate(locale, "settings.vowelLength")}</span>
                <MacSwitch
                  checked={settings.showVowelLength}
                  ariaLabel={translate(locale, "settings.vowelLength")}
                  onChange={(next) => onUpdate({ showVowelLength: next })}
                />
              </div>

              <div className="helle-settings-row">
                <span>{translate(locale, "settings.audioSpeed")}</span>
                <MacSegmentedControl
                  ariaLabel={translate(locale, "settings.audioSpeed")}
                  value={settings.audioSpeed === 1.0 ? "1.0" : "0.8"}
                  options={[
                    { value: "1.0", label: translate(locale, "toolbar.audio.normal") },
                    { value: "0.8", label: translate(locale, "toolbar.audio.slow") },
                  ]}
                  onChange={(next) => onUpdate({ audioSpeed: next === "0.8" ? 0.8 : 1.0 })}
                />
              </div>

              <div className="helle-settings-row-stack">
                <div className="helle-row-between">
                  <span>{translate(locale, "settings.glassOpacity")}</span>
                  <span className="helle-meta-caption">{settings.glassOpacityPercent} %</span>
                </div>
                <input
                  type="range"
                  className="helle-mac-slider"
                  aria-label={translate(locale, "settings.glassOpacity")}
                  min={limits.GLASS_OPACITY_MIN}
                  max={limits.GLASS_OPACITY_MAX}
                  value={settings.glassOpacityPercent}
                  onChange={(e) => onUpdate({ glassOpacityPercent: Number(e.target.value) })}
                />
              </div>

              <div className="helle-settings-row-stack">
                <div className="helle-row-between">
                  <span>{translate(locale, "settings.fontScale")}</span>
                  <span className="helle-meta-caption">{settings.germanFontFloorPx} px</span>
                </div>
                <input
                  type="range"
                  className="helle-mac-slider"
                  aria-label={translate(locale, "settings.fontScale")}
                  min={limits.GERMAN_FONT_MIN_PX}
                  max={limits.GERMAN_FONT_MAX_PX}
                  value={settings.germanFontFloorPx}
                  onChange={(e) => onUpdate({ germanFontFloorPx: Number(e.target.value) })}
                />
              </div>
            </div>
          </section>

          {/* Group 3: i+1 AI Engine and macOS Keychain */}
          <section className="helle-stack-xs">
            <div className="helle-settings-group-title">
              {translate(locale, "settings.group.ai")}
            </div>
            <div className="helle-settings-group">
              <div className="helle-settings-row">
                <span>{translate(locale, "settings.aiProvider")}</span>
                <select
                  className="helle-mac-select"
                  aria-label={translate(locale, "settings.aiProvider")}
                  value={settings.aiMode}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (
                      val === "OFFLINE_COMPOSER" ||
                      val === "LOCAL_OLLAMA" ||
                      val === "MACOS_KEYCHAIN"
                    ) {
                      onUpdate({ aiMode: val });
                    }
                  }}
                >
                  <option value="OFFLINE_COMPOSER">
                    {translate(locale, "settings.ai.offline")}
                  </option>
                  <option value="LOCAL_OLLAMA">{translate(locale, "settings.ai.ollama")}</option>
                  <option value="MACOS_KEYCHAIN">
                    {translate(locale, "settings.ai.keychain")}
                  </option>
                </select>
              </div>

              {settings.aiMode === "MACOS_KEYCHAIN" ? (
                <div className="helle-settings-row-stack">
                  <div className="helle-row-wrap">
                    <SfIcon name="key" size={14} />
                    <input
                      type="password"
                      className="helle-mac-input"
                      value={apiKeyDraft}
                      onChange={(e) => setApiKeyDraft(e.target.value)}
                      placeholder={
                        hasKeychainKey
                          ? translate(locale, "settings.keychain.saved")
                          : translate(locale, "settings.keychain.placeholder")
                      }
                    />
                    <button
                      type="button"
                      className="helle-pill-btn"
                      data-primary="true"
                      onClick={() => {
                        onSaveKeychainKey(apiKeyDraft);
                        setApiKeyDraft("");
                      }}
                    >
                      {translate(locale, "settings.keychain.save")}
                    </button>
                    {hasKeychainKey ? (
                      <button type="button" className="helle-pill-btn" onClick={onClearKeychainKey}>
                        {translate(locale, "settings.keychain.clear")}
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </section>

          {/* Group 4: Local .apkg Import and CSV / Anki Export */}
          <section className="helle-stack-xs">
            <div className="helle-settings-group-title">
              {translate(locale, "settings.group.data")}
            </div>
            <div className="helle-settings-group">
              <div className="helle-settings-row-stack">
                <span>{translate(locale, "settings.apkg.importLabel")}</span>
                <input
                  type="file"
                  className="helle-file-input"
                  accept=".apkg,.zip"
                  onChange={(e) => void handleFileSelect(e)}
                />
                {apkgSummaryText ? (
                  <div className="helle-banner-ok helle-secondary-text">{apkgSummaryText}</div>
                ) : null}
              </div>

              <div className="helle-settings-row">
                <div className="helle-row-wrap">
                  <button type="button" className="helle-pill-btn" onClick={onExportCsv}>
                    <SfIcon name="tray.and.arrow.down" size={14} />
                    <span>{translate(locale, "settings.exportCsv")}</span>
                  </button>
                  <button type="button" className="helle-pill-btn" onClick={onExportAnki}>
                    <SfIcon name="tray.and.arrow.down" size={14} />
                    <span>{translate(locale, "settings.exportAnki")}</span>
                  </button>
                </div>
                <button type="button" className="helle-pill-btn" onClick={onOpenVoicePrefs}>
                  <SfIcon name="speaker.wave.2" size={14} />
                  <span>{translate(locale, "settings.openVoicePrefs")}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Group 5: Application Version and GitHub Release Update Alerts */}
          <section className="helle-stack-xs" data-testid="settings-version-section">
            <div className="helle-settings-group-title">
              {translate(locale, "settings.group.updates")}
            </div>
            <div className="helle-settings-group">
              <div className="helle-settings-row-stack">
                <div className="helle-row-between-wrap">
                  <strong data-testid="settings-installed-version">
                    {translate(locale, "settings.version.current", { version: appVersion })}
                  </strong>
                  <span className="helle-tag-chip">v{appVersion}</span>
                </div>
                <span className="helle-secondary-text" data-testid="settings-update-status">
                  {translate(locale, updateStatus, {
                    current: appVersion,
                    latest: latestVersion,
                  })}
                </span>
              </div>

              <div className="helle-settings-row">
                <span>{translate(locale, "settings.updates.autoCheck")}</span>
                <MacSwitch
                  checked={settings.autoCheckUpdates}
                  ariaLabel={translate(locale, "settings.updates.autoCheck")}
                  onChange={(next) => onUpdate({ autoCheckUpdates: next })}
                />
              </div>

              <div className="helle-settings-row">
                <div className="helle-row-wrap">
                  <button
                    type="button"
                    className="helle-pill-btn"
                    data-testid="settings-check-updates-btn"
                    disabled={updateStatus === UPDATE_STATUS_CODES.CHECKING}
                    onClick={onCheckUpdates}
                  >
                    <span>
                      {updateStatus === UPDATE_STATUS_CODES.CHECKING
                        ? translate(locale, "settings.updates.checking")
                        : translate(locale, "settings.updates.checkNow")}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="helle-pill-btn"
                    data-primary={
                      updateStatus === UPDATE_STATUS_CODES.AVAILABLE ? "true" : undefined
                    }
                    data-testid="settings-open-releases-btn"
                    onClick={onOpenReleaseDownload}
                  >
                    <SfIcon name="tray.and.arrow.down" size={14} />
                    <span>
                      {updateStatus === UPDATE_STATUS_CODES.AVAILABLE
                        ? translate(locale, "settings.updates.downloadCta", {
                            version: latestVersion,
                          })
                        : translate(locale, "settings.updates.openReleases")}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export { SettingsWorkspace as SystemSettingsSheet };
