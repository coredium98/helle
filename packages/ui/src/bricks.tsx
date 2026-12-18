import React from "react";
import type { ClauseSentence, DerivedVerb, GrammaticalGender } from "@helle/corpus";

export function PrefixVectorGlyph({
  svgPath,
  size = 20,
}: {
  svgPath: string;
  size?: number;
}): React.ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={svgPath} />
    </svg>
  );
}

export function GenderBadge({
  gender,
  article,
}: {
  gender: GrammaticalGender;
  article?: string;
}): React.ReactElement {
  const shape = gender === "DER" ? "■" : gender === "DIE" ? "●" : "◆";
  const label = article ?? (gender === "DER" ? "der" : gender === "DIE" ? "die" : "das");
  return (
    <span className={`helle-gender-badge helle-gender-${gender}`}>
      <span aria-hidden="true">{shape}</span>
      <span lang="de">{label}</span>
    </span>
  );
}

export function MagneticVerbBrick({
  verb,
  prefixSvgPath,
  showDots,
  selected,
  onSelect,
}: {
  verb: DerivedVerb;
  prefixSvgPath?: string;
  showDots: boolean;
  selected: boolean;
  onSelect: () => void;
}): React.ReactElement {
  const pfxClean = verb.prefix.replace(/-$/, "");
  const rootPart = verb.syllables
    .split("·")
    .slice(1)
    .join(showDots ? "·" : "");

  if (verb.separability === "SEPARABLE") {
    return (
      <button
        type="button"
        className="helle-brick-btn"
        data-selected={selected}
        onClick={onSelect}
        aria-label={`${verb.verb}: ${verb.natural.fr}`}
      >
        <span className="helle-brick-part helle-brick-prefix-sep" lang="de">
          {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={17} /> : null}
          <span>{pfxClean}</span>
        </span>
        <span className="helle-brick-notch" aria-hidden="true">
          ╌
        </span>
        <span className="helle-brick-part helle-brick-stem-sep" lang="de">
          {rootPart}
        </span>
      </button>
    );
  }

  if (verb.separability === "DUAL_STRESS") {
    const parts = verb.syllables.split("·");
    return (
      <button
        type="button"
        className="helle-brick-btn"
        data-selected={selected}
        onClick={onSelect}
        aria-label={`${verb.verb}: ${verb.natural.fr}`}
      >
        <span className="helle-brick-part helle-brick-dual" lang="de">
          {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={17} /> : null}
          {parts.map((seg, idx) => (
            <React.Fragment key={`${seg}-${idx}`}>
              {idx > 0 && showDots ? <span aria-hidden="true">·</span> : null}
              <span className={idx === verb.stressedSyllableIndex ? "helle-stress-bar" : undefined}>
                {seg}
              </span>
            </React.Fragment>
          ))}
        </span>
      </button>
    );
  }

  const display = showDots ? verb.syllables : verb.verb;
  return (
    <button
      type="button"
      className="helle-brick-btn"
      data-selected={selected}
      onClick={onSelect}
      aria-label={`${verb.verb}: ${verb.natural.fr}`}
    >
      <span className="helle-brick-part helle-brick-welded" lang="de">
        {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={17} /> : null}
        <span>{display}</span>
      </span>
    </button>
  );
}

export function SatzklammerStage({
  clause,
  clauseKind,
  locale,
  onPlayAudio,
}: {
  clause: ClauseSentence;
  clauseKind: "hauptsatz" | "perfekt" | "nebensatz";
  locale: "fr" | "en";
  onPlayAudio: (text: string) => void;
}): React.ReactElement {
  const words = clause.germanPlain.split(/\s+/);
  const hasSplitBracket = clause.closingToken.length > 0 && clauseKind !== "nebensatz";

  return (
    <div
      className="helle-card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        background: "var(--canvas-bg)",
      }}
    >
      {hasSplitBracket ? (
        <svg
          viewBox="0 0 320 44"
          style={{ width: "100%", height: 38, overflow: "visible" }}
          aria-hidden="true"
        >
          <text
            x="160"
            y="10"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--accent-macos)"
          >
            {clauseKind === "perfekt"
              ? "Tenaille Perfekt : Aux ... [-ge-]"
              : "Tenaille V2 ... Préfixe"}
          </text>
          <path
            d="M 38 40 C 92 18, 228 18, 282 40"
            fill="none"
            stroke="var(--accent-macos)"
            strokeWidth="2"
            strokeDasharray={clauseKind === "perfekt" ? "5 3" : undefined}
          />
          <circle cx="38" cy="40" r="3.5" fill="var(--accent-macos)" />
          <circle cx="282" cy="40" r="3.5" fill="var(--morph-sep-prefix)" />
        </svg>
      ) : null}

      <div
        lang="de"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 6,
        }}
      >
        {words.map((w, idx) => {
          const stripped = w.replace(/[.,!?]/g, "");
          const isV2 = stripped.toLowerCase() === clause.v2Token.toLowerCase();
          const isEnd =
            clause.closingToken.length > 0 &&
            clause.closingToken.toLowerCase().split(" ").includes(stripped.toLowerCase());

          const hasGeWedge =
            clauseKind === "perfekt" && isEnd && /^[a-zäöüß]+ge[a-zäöüß]+$/i.test(stripped);

          return (
            <span
              key={`${w}-${idx}`}
              style={{
                padding: isV2 || isEnd ? "3px 8px" : "2px 0",
                borderRadius: 6,
                fontWeight: isV2 || isEnd ? 700 : 500,
                background: isV2
                  ? "var(--accent-macos-soft)"
                  : isEnd
                    ? "var(--morph-sep-prefix-bg)"
                    : "transparent",
                color: isV2
                  ? "var(--accent-macos)"
                  : isEnd
                    ? "var(--morph-sep-prefix)"
                    : "var(--ink-primary)",
              }}
            >
              {hasGeWedge ? stripped.replace(/ge/i, "·[ge]·") : w}
            </span>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontSize: 12,
          color: "var(--ink-secondary)",
          borderTop: "1px solid var(--divider-hairline)",
          paddingTop: 8,
        }}
      >
        <div>
          <strong style={{ color: "var(--ink-primary)" }}>{clause.natural[locale]}</strong>
        </div>
        <div style={{ color: "var(--ink-tertiary)" }}>{clause.literal[locale]}</div>
      </div>

      <div>
        <button
          type="button"
          className="helle-pill-btn"
          onClick={() => onPlayAudio(clause.germanPlain)}
        >
          <span>🔊</span>
          <span>{clause.germanPlain}</span>
        </button>
      </div>
    </div>
  );
}
