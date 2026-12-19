import React, { useState } from "react";
import {
  CEFR_LEVELS,
  CORNELSEN_TOPICS,
  COURSE_UNITS,
  GRAMMAR_THEORY_MODULES,
  VERB_CATEGORIES,
  VERB_ROOTS,
  type CefrLevel,
  type CornelsenTopic,
} from "@helle/corpus";
import {
  CORNELSEN_VOLUME_FILTERS,
  HELLE_APP_VERSION,
  HELLE_DEFAULTS,
  HOST_PLATFORM_CODES,
  LEARNING_STRAND_ORDER,
  LOCALE_BADGE_CODE,
  MORPHOLOGY_VIEW_ORDER,
  REFERENCE_STRAND_ORDER,
  STRAND_IDS,
  translate,
  UPDATE_STATUS_CODES,
  type CornelsenVolumeFilter,
  type HostPlatformCode,
  type MorphologyViewId,
  type StrandId,
  type UiLocale,
  type UpdateStatusCode,
} from "@helle/i18n";
import { resolveCategoryIconName, SfIcon, type SfIconName } from "./icons";
import {
  formatPlatformShortcut,
  isWindowChromeDragCandidate,
  shouldZoomWindowOnChromeDoubleClick,
} from "./window-chrome";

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

const WINDOW_CFG = HELLE_DEFAULTS.window;

export function HelleWindowShell({
  locale,
  isNativeHost,
  hostPlatform = HOST_PLATFORM_CODES.MACOS,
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
  hostPlatform?: HostPlatformCode;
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
  const showMacTrafficSpacer = isNativeHost && hostPlatform === HOST_PLATFORM_CODES.MACOS;
  const searchShortcutLabel = formatPlatformShortcut("K", hostPlatform);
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
        if (moveEv.clientX < WINDOW_CFG.sidebarCollapseThresholdPx) {
          if (sidebarOpen) onToggleSidebar();
          return;
        }
        onResizeSidebar?.(moveEv.clientX);
      } else {
        const rightWidth = window.innerWidth - moveEv.clientX;
        if (rightWidth < WINDOW_CFG.inspectorCollapseThresholdPx) {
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
      data-platform={hostPlatform}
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
        {showMacTrafficSpacer ? (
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
                data-active={audioSpeed === HELLE_DEFAULTS.audio.slowSpeed}
                title={
                  audioSpeed === HELLE_DEFAULTS.audio.normalSpeed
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
                title={translate(locale, "toolbar.search.placeholder", {
                  shortcut: searchShortcutLabel,
                })}
                aria-label={translate(locale, "toolbar.search.aria", {
                  shortcut: searchShortcutLabel,
                })}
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
