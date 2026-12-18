import React, { useMemo, useState } from "react";
import { CORNELSEN_TOPICS, NOUN_ENTRIES, VERB_ROOTS } from "@helle/corpus";
import type { LearnerSettings } from "@helle/db";
import { translate, type UiLocale } from "@helle/i18n";
import { openMacVoiceSettings } from "@helle/platform";

export function QuickJumpModal({
  locale,
  onClose,
  onJumpVerb,
  onJumpNoun,
  onJumpCornelsen,
}: {
  locale: UiLocale;
  onClose: () => void;
  onJumpVerb: (rootId: string, verbId: string) => void;
  onJumpNoun: (nounId: string) => void;
  onJumpCornelsen: (topicId: string) => void;
}): React.ReactElement {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: Array<{
      key: string;
      badge: string;
      title: string;
      subtitle: string;
      action: () => void;
    }> = [];

    for (const root of VERB_ROOTS) {
      for (const d of root.derivatives) {
        if (
          !q ||
          d.verb.toLowerCase().includes(q) ||
          d.natural.fr.toLowerCase().includes(q) ||
          d.natural.en.toLowerCase().includes(q) ||
          d.prefix.toLowerCase().includes(q)
        ) {
          items.push({
            key: d.id,
            badge: `${d.cefr} · Verbe`,
            title: d.syllables,
            subtitle: d.natural[locale],
            action: () => {
              onJumpVerb(root.id, d.id);
              onClose();
            },
          });
        }
      }
    }

    for (const n of NOUN_ENTRIES) {
      if (
        !q ||
        n.noun.toLowerCase().includes(q) ||
        n.meaning.fr.toLowerCase().includes(q) ||
        n.meaning.en.toLowerCase().includes(q)
      ) {
        items.push({
          key: n.id,
          badge: `${n.cefr} · Nom`,
          title: `${n.article} ${n.syllables}`,
          subtitle: n.meaning[locale],
          action: () => {
            onJumpNoun(n.id);
            onClose();
          },
        });
      }
    }

    for (const c of CORNELSEN_TOPICS) {
      if (!q || c.titleDe.toLowerCase().includes(q) || c.chapterCode.toLowerCase().includes(q)) {
        items.push({
          key: c.id,
          badge: "Cornelsen",
          title: c.chapterCode,
          subtitle: c.label[locale],
          action: () => {
            onJumpCornelsen(c.id);
            onClose();
          },
        });
      }
    }

    return items.slice(0, 14);
  }, [query, locale, onJumpVerb, onJumpNoun, onJumpCornelsen, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 18, 24, 0.35)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 84,
        zIndex: 50,
      }}
    >
      <div
        className="helle-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(560px, 92vw)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          boxShadow: "0 20px 50px rgba(0,0,0,0.22)",
        }}
      >
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={translate(locale, "cmdk.placeholder")}
          style={{
            height: 40,
            padding: "0 12px",
            borderRadius: 8,
            border: "1px solid var(--border-card)",
            background: "var(--canvas-bg)",
            color: "var(--ink-primary)",
            fontSize: 14,
          }}
        />
        <div
          style={{
            maxHeight: 340,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {results.length === 0 ? (
            <div style={{ padding: 12, color: "var(--ink-tertiary)" }}>
              {translate(locale, "cmdk.empty")}
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={r.action}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: "none",
                  background: "transparent",
                  color: "var(--ink-primary)",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div>
                  <strong lang="de" style={{ fontSize: 15 }}>
                    {r.title}
                  </strong>
                  <div style={{ fontSize: 12, color: "var(--ink-secondary)" }}>{r.subtitle}</div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-tertiary)" }}>
                  {r.badge}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function SettingsModal({
  settings,
  onUpdate,
  onExportCsv,
  onClose,
}: {
  settings: LearnerSettings;
  onUpdate: (patch: Partial<LearnerSettings>) => void;
  onExportCsv: () => void;
  onClose: () => void;
}): React.ReactElement {
  const locale = settings.uiLocale;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 18, 24, 0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      <div
        className="helle-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(480px, 92vw)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          boxShadow: "0 20px 50px rgba(0,0,0,0.22)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: 16 }}>{translate(locale, "settings.title")}</strong>
          <button type="button" className="helle-pill-btn" onClick={onClose}>
            OK
          </button>
        </div>

        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{translate(locale, "settings.language")}</span>
          <select
            value={settings.uiLocale}
            onChange={(e) => onUpdate({ uiLocale: e.target.value as "fr" | "en" })}
            style={{ height: 30, borderRadius: 7, padding: "0 8px" }}
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </label>

        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{translate(locale, "settings.theme")}</span>
          <select
            value={settings.theme}
            onChange={(e) => onUpdate({ theme: e.target.value as "paper-light" | "slate-dark" })}
            style={{ height: 30, borderRadius: 7, padding: "0 8px" }}
          >
            <option value="paper-light">{translate(locale, "settings.theme.light")}</option>
            <option value="slate-dark">{translate(locale, "settings.theme.dark")}</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span>
            {translate(locale, "settings.glassOpacity")} ({settings.glassOpacityPercent} %)
          </span>
          <input
            type="range"
            min={45}
            max={96}
            value={settings.glassOpacityPercent}
            onChange={(e) => onUpdate({ glassOpacityPercent: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span>
            {translate(locale, "settings.fontScale")} ({settings.germanFontFloorPx} px)
          </span>
          <input
            type="range"
            min={16}
            max={22}
            value={settings.germanFontFloorPx}
            onChange={(e) => onUpdate({ germanFontFloorPx: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{translate(locale, "settings.syllableDots")}</span>
          <input
            type="checkbox"
            checked={settings.showSyllableDots}
            onChange={(e) => onUpdate({ showSyllableDots: e.target.checked })}
          />
        </label>

        <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{translate(locale, "settings.aiProvider")}</span>
          <select
            value={settings.aiMode}
            onChange={(e) =>
              onUpdate({
                aiMode: e.target.value as "OFFLINE_COMPOSER" | "LOCAL_OLLAMA" | "MACOS_KEYCHAIN",
              })
            }
            style={{ height: 30, borderRadius: 7, padding: "0 8px" }}
          >
            <option value="OFFLINE_COMPOSER">Compositeur morphologique hors-ligne</option>
            <option value="LOCAL_OLLAMA">Ollama local (127.0.0.1:11434)</option>
          </select>
        </label>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 6 }}>
          <button type="button" className="helle-pill-btn" onClick={onExportCsv}>
            {translate(locale, "settings.exportCsv")}
          </button>
          <button type="button" className="helle-pill-btn" onClick={openMacVoiceSettings}>
            {translate(locale, "settings.openVoicePrefs")}
          </button>
        </div>
      </div>
    </div>
  );
}
