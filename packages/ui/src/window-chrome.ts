import type React from "react";
import { HELLE_DEFAULTS, HOST_PLATFORM_CODES, type HostPlatformCode } from "@helle/i18n";

const WINDOW_CFG = HELLE_DEFAULTS.window;

export const WINDOW_CHROME_INTERACTIVE_SELECTOR = [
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

export function isWindowChromeDragCandidate(ev: React.MouseEvent<HTMLElement>): boolean {
  if (ev.button !== 0 || ev.defaultPrevented || typeof window === "undefined") {
    return false;
  }
  if (document.documentElement.dataset.fullscreen === "true") {
    return false;
  }
  const borderPx = WINDOW_CFG.resizePerimeterPx;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (
    vw <= borderPx * 2 ||
    vh <= borderPx * 2 ||
    ev.clientX <= borderPx ||
    ev.clientX >= vw - borderPx ||
    ev.clientY <= borderPx ||
    ev.clientY >= vh - borderPx
  ) {
    return false;
  }
  const el = resolvePointerElement(ev.target);
  if (!el || el.closest(WINDOW_CHROME_INTERACTIVE_SELECTOR)) {
    return false;
  }
  return Boolean(el.closest('[data-window-drag="true"]'));
}

export function shouldZoomWindowOnChromeDoubleClick(ev: React.MouseEvent<HTMLElement>): boolean {
  if (!isWindowChromeDragCandidate(ev)) {
    return false;
  }
  const el = resolvePointerElement(ev.target);
  if (!el) return false;
  if (el.closest('[data-window-zoom="true"]')) {
    return true;
  }
  return ev.clientY <= WINDOW_CFG.titlebarDoubleClickMaxYPx;
}

export function formatPlatformShortcut(
  keySymbol: string,
  platform: HostPlatformCode = HOST_PLATFORM_CODES.MACOS,
): string {
  return platform === HOST_PLATFORM_CODES.WINDOWS ? `Ctrl+${keySymbol}` : `⌘${keySymbol}`;
}
