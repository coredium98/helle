import React, { useEffect, useState } from "react";
import type { GrammarReferenceTable, SlotFrameGenerator } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, SfIcon } from "@helle/ui";

function composeSlotSentence(a: string, b: string, c: string): string {
  let mid = b;
  if (a === "Wir") {
    mid = mid.replace(/^gehe\b/, "gehen").replace(/^fahre\b/, "fahren");
  }
  if (a.startsWith("Ich bin ")) {
    mid = mid.split(" / ")[0]?.replace(" (Wo)", "") ?? mid;
  } else if (a.startsWith("Ich gehe ")) {
    mid = mid.split(" / ")[1]?.replace(" (Wohin)", "") ?? mid;
  }
  const raw = `${a} ${mid} ${c}`.replace(/\s+/g, " ").trim();
  const isQuestion = /^(Können|Könnten|Könntest|Möchten|Wann|Wo|Wie|Darf|Haben)\b/.test(raw);
  if (/[.?!]$/.test(raw)) {
    return isQuestion ? raw.replace(/\.$/, "?") : raw;
  }
  return `${raw}${isQuestion ? "?" : "."}`;
}

export function ChunkToSlotBuilder({
  generator,
  locale,
  onPlayAudio,
}: {
  generator: SlotFrameGenerator;
  locale: UiLocale;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [idxA, setIdxA] = useState(0);
  const [idxB, setIdxB] = useState(0);
  const [idxC, setIdxC] = useState(0);

  useEffect(() => {
    setIdxA(0);
    setIdxB(0);
    setIdxC(0);
  }, [generator]);

  const choiceA = generator.slotAChoices[idxA] ?? generator.slotAChoices[0];
  const choiceB = generator.slotBChoices[idxB] ?? generator.slotBChoices[0];
  const choiceC = generator.slotCChoices[idxC] ?? generator.slotCChoices[0];

  if (!choiceA || !choiceB || !choiceC) {
    return <div />;
  }

  const builtSentence = composeSlotSentence(
    choiceA.germanChunk,
    choiceB.germanChunk,
    choiceC.germanChunk,
  );

  return (
    <div className="helle-inset-well helle-stack-sm" data-testid="chunk-to-slot-builder">
      <div className="helle-row-between-wrap">
        <strong>{generator.title[locale]}</strong>
        <span className="helle-meta-caption">{generator.instruction[locale]}</span>
      </div>

      <div className="helle-grid-3">
        {/* Slot A */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{generator.slotALabel[locale]}</span>
          {generator.slotAChoices.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              className="helle-scoba-tile"
              data-active={i === idxA}
              onClick={() => {
                setIdxA(i);
                onPlayAudio(
                  composeSlotSentence(ch.germanChunk, choiceB.germanChunk, choiceC.germanChunk),
                );
              }}
            >
              <span className="helle-meta-caption">{ch.visualCue}</span>
              <strong lang="de">{ch.germanChunk}</strong>
              <span className="helle-secondary-text">{ch.roleNote[locale]}</span>
            </button>
          ))}
        </div>

        {/* Slot B */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{generator.slotBLabel[locale]}</span>
          {generator.slotBChoices.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              className="helle-scoba-tile"
              data-active={i === idxB}
              onClick={() => {
                setIdxB(i);
                onPlayAudio(
                  composeSlotSentence(choiceA.germanChunk, ch.germanChunk, choiceC.germanChunk),
                );
              }}
            >
              <span className="helle-meta-caption">{ch.visualCue}</span>
              <strong lang="de">{ch.germanChunk}</strong>
              <span className="helle-secondary-text">{ch.roleNote[locale]}</span>
            </button>
          ))}
        </div>

        {/* Slot C */}
        <div className="helle-stack-xs">
          <span className="helle-meta-caption">{generator.slotCLabel[locale]}</span>
          {generator.slotCChoices.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              className="helle-scoba-tile"
              data-active={i === idxC}
              onClick={() => {
                setIdxC(i);
                onPlayAudio(
                  composeSlotSentence(choiceA.germanChunk, choiceB.germanChunk, ch.germanChunk),
                );
              }}
            >
              <span className="helle-meta-caption">{ch.visualCue}</span>
              <strong lang="de">{ch.germanChunk}</strong>
              <span className="helle-secondary-text">{ch.roleNote[locale]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="helle-card helle-row-between-wrap">
        <div className="helle-primary-meaning" lang="de">
          <strong>{builtSentence}</strong>
        </div>
        <AudioIconButton
          germanText={builtSentence}
          locale={locale}
          label={translate(locale, "inspector.listen")}
          primary
          onPlay={() => onPlayAudio(builtSentence)}
        />
      </div>
    </div>
  );
}

export function GrammarReferenceTablesSection({
  tables,
  locale,
  onPlayAudio,
}: {
  tables: readonly GrammarReferenceTable[];
  locale: UiLocale;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  return (
    <div className="helle-stack-md" data-testid="grammar-reference-tables">
      {tables.map((tbl) => (
        <div key={tbl.id} className="helle-card helle-stack-xs">
          <div className="helle-row-between-wrap">
            <strong>{tbl.title[locale]}</strong>
            {tbl.caption ? <span className="helle-meta-caption">{tbl.caption[locale]}</span> : null}
          </div>
          <div className="helle-matrix-wrap">
            <table className="helle-matrix-table">
              <thead>
                <tr>
                  {tbl.headers.map((h, hIdx) => (
                    <th key={`${tbl.id}-h-${hIdx}`} className="helle-matrix-th">
                      {h[locale]}
                    </th>
                  ))}
                  <th
                    className="helle-matrix-th"
                    aria-label={translate(locale, "inspector.listen")}
                  >
                    <SfIcon name="speaker.wave.2" size={13} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {tbl.rows.map((row, rIdx) => (
                  <tr
                    key={`${tbl.id}-r-${rIdx}`}
                    className={row.audioDe ? "helle-clickable-row" : undefined}
                    onClick={() => {
                      if (row.audioDe) onPlayAudio(row.audioDe);
                    }}
                  >
                    {row.cells.map((c, cIdx) => (
                      <td key={`${tbl.id}-r-${rIdx}-c-${cIdx}`} className="helle-matrix-td">
                        {cIdx === 0 ? <strong>{c[locale]}</strong> : c[locale]}
                      </td>
                    ))}
                    <td className="helle-matrix-td">
                      {row.audioDe ? (
                        <AudioIconButton
                          germanText={row.audioDe}
                          locale={locale}
                          onPlay={() => {
                            if (row.audioDe) onPlayAudio(row.audioDe);
                          }}
                        />
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
