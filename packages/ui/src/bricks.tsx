import React from "react";
import {
  formatPartizipWithGeWedge,
  formatSyllableDisplay,
  stripPrefixHyphen,
  type ClauseSentence,
  type DerivedVerb,
  type GrammaticalGender,
  type Separability,
} from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton } from "./primitives";

export function PrefixVectorGlyph({
  svgPath,
  size = 18,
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
      strokeWidth={2.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={svgPath} />
    </svg>
  );
}

function GenderGeometricShape({ gender }: { gender: GrammaticalGender }): React.ReactElement {
  return (
    <svg width={10} height={10} viewBox="0 0 10 10" aria-hidden="true">
      {gender === "DER" ? (
        <rect x="1.5" y="1.5" width="7" height="7" rx="1.3" fill="currentColor" />
      ) : gender === "DIE" ? (
        <circle cx="5" cy="5" r="3.7" fill="currentColor" />
      ) : (
        <polygon points="5,1 9,5 5,9 1,5" fill="currentColor" />
      )}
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
  const label = article ?? (gender === "DER" ? "der" : gender === "DIE" ? "die" : "das");
  return (
    <span className={`helle-gender-badge helle-gender-${gender}`}>
      <GenderGeometricShape gender={gender} />
      <span lang="de">{label}</span>
    </span>
  );
}

function MagneticNotchSvg(): React.ReactElement {
  return (
    <span className="helle-brick-notch" aria-hidden="true">
      <svg
        width={12}
        height={14}
        viewBox="0 0 12 14"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <line x1="2" y1="7" x2="4.5" y2="7" strokeLinecap="round" />
        <line x1="7.5" y1="7" x2="10" y2="7" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function SpatialVectorBadge({ mode }: { mode: "WOHIN" | "WO" }): React.ReactElement {
  return (
    <svg
      width={16}
      height={14}
      viewBox="0 0 18 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      {mode === "WOHIN" ? (
        <>
          <rect x="9.5" y="2.5" width="6.5" height="9" rx="1.4" />
          <path d="M1.5 7h9.5M8.2 4.4L11 7l-2.8 2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <rect x="3" y="2" width="12" height="10" rx="2" />
          <circle cx="9" cy="7" r="2.1" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

export function MagneticVerbBrick({
  verb,
  prefixSvgPath,
  showDots,
  showVowelLength = false,
  locale = "fr",
  selected,
  interactive = true,
  onSelect,
}: {
  verb: DerivedVerb;
  prefixSvgPath?: string;
  showDots: boolean;
  showVowelLength?: boolean;
  locale?: UiLocale;
  selected: boolean;
  interactive?: boolean;
  onSelect?: () => void;
}): React.ReactElement {
  const pfxClean = stripPrefixHyphen(verb.prefix);
  const formattedSyl = formatSyllableDisplay(verb.syllables, {
    showDots,
    showVowelLength,
    syllablesWithLength: verb.syllablesWithLength,
  });
  const pfxSyllableCount =
    pfxClean === "zurück" ||
    pfxClean === "vorbei" ||
    pfxClean === "kennen" ||
    pfxClean === "über" ||
    pfxClean === "unter" ||
    pfxClean === "wieder" ||
    pfxClean === "wider"
      ? 2
      : 1;

  const rawSegments = (showVowelLength ? verb.syllablesWithLength : verb.syllables).split("·");
  const prefixDisplay = rawSegments.slice(0, pfxSyllableCount).join(showDots ? "·" : "");
  const stemDisplay = rawSegments.slice(pfxSyllableCount).join(showDots ? "·" : "");

  let inner: React.ReactNode;

  if (verb.separability === "SEPARABLE") {
    inner = (
      <>
        <span className="helle-brick-part helle-brick-prefix-sep" lang="de">
          {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={16} /> : null}
          <span className="helle-stress-bar">{prefixDisplay}</span>
        </span>
        <MagneticNotchSvg />
        <span className="helle-brick-part helle-brick-stem-sep" lang="de">
          {stemDisplay}
        </span>
      </>
    );
  } else if (verb.separability === "DUAL_STRESS" && verb.stressedSyllableIndex === 0) {
    // Prefix-stressed separable Wechselpräfix: show open magnetic notch + underlined prefix
    inner = (
      <>
        <span className="helle-brick-part helle-brick-prefix-dual-sep" lang="de">
          {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={16} /> : null}
          <span className="helle-stress-bar">{prefixDisplay}</span>
        </span>
        <MagneticNotchSvg />
        <span className="helle-brick-part helle-brick-stem-sep" lang="de">
          {stemDisplay}
        </span>
      </>
    );
  } else if (verb.separability === "DUAL_STRESS") {
    // Stem-stressed inseparable Wechselpräfix: welded monobloc with underlined stem syllable
    inner = (
      <span className="helle-brick-part helle-brick-dual" lang="de">
        {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={16} /> : null}
        {rawSegments.map((seg, idx) => (
          <React.Fragment key={`${seg}-${idx}`}>
            {idx > 0 && showDots ? <span aria-hidden="true">·</span> : null}
            <span className={idx === verb.stressedSyllableIndex ? "helle-stress-bar" : undefined}>
              {seg}
            </span>
          </React.Fragment>
        ))}
      </span>
    );
  } else {
    inner = (
      <span className="helle-brick-part helle-brick-welded" lang="de">
        {prefixSvgPath ? <PrefixVectorGlyph svgPath={prefixSvgPath} size={16} /> : null}
        <span>{formattedSyl}</span>
      </span>
    );
  }

  if (!interactive) {
    return (
      <span className="helle-brick-static" data-selected={selected}>
        {inner}
      </span>
    );
  }

  return (
    <button
      type="button"
      className="helle-brick-btn"
      data-selected={selected}
      onClick={onSelect}
      aria-label={`${verb.verb}: ${verb.natural[locale]}`}
    >
      {inner}
    </button>
  );
}

export function SatzklammerStage({
  clause,
  clauseKind,
  separability,
  prefixRaw,
  stressedSyllableIndex,
  locale,
  onPlayAudio,
}: {
  clause: ClauseSentence;
  clauseKind: "hauptsatz" | "perfekt" | "nebensatz";
  separability?: Separability;
  prefixRaw?: string;
  stressedSyllableIndex?: number;
  locale: UiLocale;
  onPlayAudio: (text: string) => void;
}): React.ReactElement {
  const words = clause.germanPlain.split(/\s+/);
  const hasClosing = clause.closingToken.length > 0;
  const isSepLike =
    separability === "SEPARABLE" || (separability === "DUAL_STRESS" && stressedSyllableIndex === 0);

  return (
    <div className="helle-satzklammer-box">
      {/* Accurate 3-Slot Structural Tension Bar (zero misaligned pixel curves) */}
      <div className="helle-tension-bar">
        {clauseKind === "nebensatz" ? (
          <>
            <span className="helle-tension-slot-v2">
              {translate(locale, "inspector.bracket.slotMagnet", { token: clause.v2Token })}
            </span>
            <span className="helle-tension-track-dashed" aria-hidden="true" />
            {hasClosing ? (
              <span className="helle-tension-slot-end">
                {translate(locale, "inspector.bracket.slotWelded", { token: clause.closingToken })}
              </span>
            ) : null}
          </>
        ) : hasClosing ? (
          <>
            <span className="helle-tension-slot-v2">
              {translate(locale, "inspector.bracket.slotV2", { token: clause.v2Token })}
            </span>
            <span className="helle-tension-track" aria-hidden="true" />
            {clauseKind === "perfekt" && isSepLike ? (
              <>
                <span className="helle-tension-slot-ge">
                  {translate(locale, "inspector.bracket.slotGe")}
                </span>
                <span className="helle-tension-track" aria-hidden="true" />
              </>
            ) : null}
            <span className="helle-tension-slot-end">
              {translate(locale, "inspector.bracket.slotEnd", { token: clause.closingToken })}
            </span>
          </>
        ) : (
          <span className="helle-tension-slot-v2">
            {translate(locale, "inspector.bracket.v2Intact", { token: clause.v2Token })}
          </span>
        )}
      </div>

      <div className="helle-row-between">
        <div className="helle-clause-words" lang="de">
          {words.map((w, idx) => {
            const stripped = w.replace(/[.,!?]/g, "");
            const isV2 = stripped.toLowerCase() === clause.v2Token.toLowerCase();
            const isEnd =
              hasClosing &&
              clause.closingToken.toLowerCase().split(" ").includes(stripped.toLowerCase());

            const displayToken =
              clauseKind === "perfekt" && isEnd
                ? formatPartizipWithGeWedge(w, separability, prefixRaw, stressedSyllableIndex)
                : w;

            const tokenClass = isV2
              ? "helle-clause-token-v2"
              : isEnd
                ? "helle-clause-token-end"
                : "helle-clause-token";

            return (
              <span key={`${w}-${idx}`} className={tokenClass}>
                {displayToken}
              </span>
            );
          })}
        </div>

        <AudioIconButton
          germanText={clause.germanPlain}
          locale={locale}
          onPlay={() => onPlayAudio(clause.germanPlain)}
        />
      </div>

      <div className="helle-clause-glosses">
        <div>
          <strong>{clause.natural[locale]}</strong>
        </div>
        <div className="helle-secondary-text">{clause.literal[locale]}</div>
      </div>
    </div>
  );
}
