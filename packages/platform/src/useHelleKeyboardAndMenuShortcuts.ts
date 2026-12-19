import { useEffect } from "react";
import {
  NATIVE_MENU_COMMANDS,
  STRAND_IDS,
  STRAND_ORDER,
  type NativeMenuCommand,
  type StrandId,
} from "@helle/i18n";
import { requestNativeWindowClose } from "./bridge-client";

export function useHelleKeyboardAndMenuShortcuts(options: {
  spotlightOpen: boolean;
  settingsOpen: boolean;
  setSpotlightOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  setSettingsOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  setSidebarOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  setInspectorOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  selectStrand: (strand: StrandId) => void;
  stepZoom: (direction: "in" | "out" | "reset") => void;
  triggerUpdateCheck: () => Promise<unknown>;
  exportCsv: () => void;
  exportAnki: () => void;
  reopenCalibrationAndPractice: () => void;
  playActiveSelection: () => void;
}): void {
  const {
    spotlightOpen,
    settingsOpen,
    setSpotlightOpen,
    setSettingsOpen,
    setSidebarOpen,
    setInspectorOpen,
    selectStrand,
    stepZoom,
    triggerUpdateCheck,
    exportCsv,
    exportAnki,
    reopenCalibrationAndPractice,
    playActiveSelection,
  } = options;

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent): void => {
      const mod = ev.metaKey || ev.ctrlKey;
      if (mod && !ev.shiftKey && !ev.altKey && /^[1-9]$/.test(ev.key)) {
        const idx = Number(ev.key) - 1;
        const targetStrand = STRAND_ORDER[idx];
        if (targetStrand) {
          ev.preventDefault();
          selectStrand(targetStrand);
        }
        return;
      }

      if (mod && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setSpotlightOpen((v) => !v);
      } else if (mod && ev.key === ",") {
        ev.preventDefault();
        setSettingsOpen((v) => !v);
      } else if (mod && ev.key.toLowerCase() === "w") {
        if (spotlightOpen) {
          ev.preventDefault();
          setSpotlightOpen(false);
        } else if (settingsOpen) {
          ev.preventDefault();
          setSettingsOpen(false);
        }
      } else if (mod && (ev.key === "=" || ev.key === "+")) {
        ev.preventDefault();
        stepZoom("in");
      } else if (mod && ev.key === "-") {
        ev.preventDefault();
        stepZoom("out");
      } else if (mod && ev.key === "0") {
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
      else if (cmd === NATIVE_MENU_COMMANDS.RUN_CALIBRATION) reopenCalibrationAndPractice();
      else if (cmd === NATIVE_MENU_COMMANDS.PLAY_SELECTION) playActiveSelection();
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
    reopenCalibrationAndPractice,
    selectStrand,
    setInspectorOpen,
    setSettingsOpen,
    setSidebarOpen,
    setSpotlightOpen,
    settingsOpen,
    spotlightOpen,
    stepZoom,
    triggerUpdateCheck,
  ]);
}
