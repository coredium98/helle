import React, { useState } from "react";
import type { CefrLevel } from "@helle/corpus";
import {
  AI_PROVIDER_CODES,
  HELLE_APP_VERSION,
  HELLE_DEFAULTS,
  LOCALE_BADGE_CODE,
  normalizeAiProviderCode,
  translate,
  UPDATE_STATUS_CODES,
  type AiProviderCode,
  type UiLocale,
  type UpdateStatusCode,
} from "@helle/i18n";
import { SfIcon } from "./icons";
import { MacSegmentedControl, MacSwitch } from "./primitives";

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
  aiMode: AiProviderCode;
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
  const slowSpeedStr = String(HELLE_DEFAULTS.audio.slowSpeed);
  const normalSpeedStr = String(HELLE_DEFAULTS.audio.normalSpeed);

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
                  value={
                    settings.audioSpeed === HELLE_DEFAULTS.audio.slowSpeed
                      ? slowSpeedStr
                      : normalSpeedStr
                  }
                  options={[
                    { value: normalSpeedStr, label: translate(locale, "toolbar.audio.normal") },
                    { value: slowSpeedStr, label: translate(locale, "toolbar.audio.slow") },
                  ]}
                  onChange={(next) =>
                    onUpdate({
                      audioSpeed: next === slowSpeedStr ? 0.8 : 1.0,
                    })
                  }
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

          {/* Group 3: i+1 AI Engine and System Credential Vault */}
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
                  onChange={(e) => onUpdate({ aiMode: normalizeAiProviderCode(e.target.value) })}
                >
                  <option value={AI_PROVIDER_CODES.OFFLINE_COMPOSER}>
                    {translate(locale, "settings.ai.offline")}
                  </option>
                  <option value={AI_PROVIDER_CODES.LOCAL_OLLAMA}>
                    {translate(locale, "settings.ai.ollama")}
                  </option>
                  <option value={AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT}>
                    {translate(locale, "settings.ai.keychain")}
                  </option>
                </select>
              </div>

              {settings.aiMode === AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT ? (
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
