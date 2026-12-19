import React, { useEffect, useMemo, useState } from "react";
import { searchCorpus, type CorpusSearchResult } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { SfIcon } from "./icons";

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
