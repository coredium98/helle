import React, { useMemo, useState } from "react";
import { VANPATTEN_ITEMS, VERB_ROOTS, type DerivedVerb } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import {
  evaluateWrittenGerman,
  type ConfusionEdge,
  type FsrsCardRecord,
  type WrittenEvaluation,
} from "@helle/learning-engine";

export interface PracticeWorkspaceProps {
  locale: UiLocale;
  calibrationCompleted: boolean;
  cards: Record<string, FsrsCardRecord>;
  confusions: ConfusionEdge[];
  onCompleteCalibration: (knownIds: string[]) => void;
  onGradeCard: (lexemeId: string, grade: 1 | 2 | 3 | 4, latencyMs: number) => void;
  onPlayAudio: (germanText: string) => void;
}

const CALIBRATION_SAMPLE_IDS = [
  "lex_v_ankommen_01",
  "lex_v_aufstehen_01",
  "lex_v_einkaufen_01",
  "lex_v_aufmachen_01",
  "lex_v_mitkommen_01",
  "lex_v_verstehen_01",
  "lex_v_bekommen_01",
  "lex_v_vorstellen_01",
  "lex_v_nachdenken_01",
  "lex_v_unterschreiben_01",
  "lex_v_umfahren_sep_01",
  "lex_v_uebersetzen_insep_01",
];

export function PracticeWorkspace({
  locale,
  calibrationCompleted,
  cards,
  confusions,
  onCompleteCalibration,
  onGradeCard,
  onPlayAudio,
}: PracticeWorkspaceProps): React.ReactElement {
  const allVerbs = useMemo(() => VERB_ROOTS.flatMap((r) => r.derivatives), []);

  const [checkedCalib, setCheckedCalib] = useState<Set<string>>(
    () => new Set(["lex_v_ankommen_01", "lex_v_aufstehen_01", "lex_v_verstehen_01"]),
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [vpAnswer, setVpAnswer] = useState<number | null>(null);
  const [writtenText, setWrittenText] = useState("");
  const [evaluation, setEvaluation] = useState<WrittenEvaluation | null>(null);
  const [cardStartedAt, setCardStartedAt] = useState(() => Date.now());

  const calibrationVerbs = useMemo(
    () =>
      CALIBRATION_SAMPLE_IDS.map((id) => allVerbs.find((v) => v.id === id)).filter(
        (v): v is DerivedVerb => Boolean(v),
      ),
    [allVerbs],
  );

  // Interleave VanPatten decoding and active FSRS production
  const isVanPattenTurn = stepIndex % 2 === 0;
  const currentVp = VANPATTEN_ITEMS[(stepIndex / 2) % VANPATTEN_ITEMS.length]!;
  const activeVerb = allVerbs[stepIndex % allVerbs.length]!;

  const topConfusionPair = useMemo(() => {
    const first = confusions[0];
    const leftId = first ? first.leftId : "lex_v_umfahren_sep_01";
    const rightId = first ? first.rightId : "lex_v_umfahren_insep_01";
    return {
      left: allVerbs.find((v) => v.id === leftId) ?? allVerbs[0]!,
      right: allVerbs.find((v) => v.id === rightId) ?? allVerbs[1]!,
      count: first?.occurrences ?? 1,
    };
  }, [confusions, allVerbs]);

  function advanceTurn(): void {
    setVpAnswer(null);
    setWrittenText("");
    setEvaluation(null);
    setCardStartedAt(Date.now());
    setStepIndex((i) => i + 1);
  }

  function handleCheckWriting(e: React.FormEvent): void {
    e.preventDefault();
    const res = evaluateWrittenGerman(writtenText, activeVerb.verb);
    setEvaluation(res);
    onPlayAudio(activeVerb.verb);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: 22, lineHeight: "26px", fontWeight: 700 }}>
        {translate(locale, "practice.session.title")}
      </h1>

      {/* Day-1 Adaptive Placement Calibration */}
      {!calibrationCompleted ? (
        <section
          className="helle-card"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            borderColor: "var(--accent-macos)",
          }}
        >
          <div>
            <strong style={{ fontSize: 15, color: "var(--accent-macos)" }}>
              {translate(locale, "practice.calibration.title")}
            </strong>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--ink-secondary)" }}>
              {translate(locale, "practice.calibration.desc")}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {calibrationVerbs.map((v) => {
              const checked = checkedCalib.has(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  className="helle-pill-btn"
                  data-primary={checked}
                  onClick={() => {
                    const next = new Set(checkedCalib);
                    if (next.has(v.id)) next.delete(v.id);
                    else next.add(v.id);
                    setCheckedCalib(next);
                  }}
                >
                  <span lang="de">{v.syllables}</span>
                  <span style={{ opacity: 0.8 }}>({v.cefr})</span>
                </button>
              );
            })}
          </div>

          <div>
            <button
              type="button"
              className="helle-pill-btn"
              data-primary="true"
              onClick={() => onCompleteCalibration([...checkedCalib])}
            >
              {translate(locale, "practice.calibration.apply")} ({checkedCalib.size})
            </button>
          </div>
        </section>
      ) : null}

      {/* Main Interleaved Practice Card */}
      {isVanPattenTurn ? (
        <section
          className="helle-card"
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--accent-macos)",
              padding: "6px 10px",
              borderRadius: 7,
              background: "var(--accent-macos-soft)",
            }}
          >
            {translate(locale, "practice.vanpatten.badge")} · {currentVp.cefr}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div lang="de" style={{ fontSize: 21, fontWeight: 700 }}>
              {currentVp.germanSentence}
            </div>
            <button
              type="button"
              className="helle-pill-btn"
              onClick={() => onPlayAudio(currentVp.germanSentence)}
            >
              🔊
            </button>
          </div>

          <div style={{ fontSize: 14, fontWeight: 600 }}>{currentVp.question[locale]}</div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 10,
            }}
          >
            {currentVp.options.map((opt, idx) => {
              const chosen = vpAnswer === idx;
              const isCorrect = idx === currentVp.correctOptionIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setVpAnswer(idx)}
                  className="helle-card"
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    fontWeight: 600,
                    borderColor:
                      vpAnswer === null
                        ? "var(--border-card)"
                        : isCorrect
                          ? "var(--status-ok)"
                          : chosen
                            ? "var(--status-warn)"
                            : "var(--border-card)",
                    background:
                      vpAnswer !== null && isCorrect
                        ? "var(--status-ok-bg)"
                        : chosen
                          ? "var(--status-warn-bg)"
                          : "var(--surface-card)",
                  }}
                >
                  {opt[locale]}
                </button>
              );
            })}
          </div>

          {vpAnswer !== null ? (
            <div
              style={{
                padding: 12,
                borderRadius: 8,
                background: "var(--canvas-bg)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 13 }}>{currentVp.explanation[locale]}</div>
              <button
                type="button"
                className="helle-pill-btn"
                data-primary="true"
                onClick={advanceTurn}
              >
                {translate(locale, "practice.next")}
              </button>
            </div>
          ) : null}
        </section>
      ) : (
        <section
          className="helle-card"
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--morph-sep-prefix)" }}>
              FSRS v5 Production · {activeVerb.cefr} (Stabilité :{" "}
              {cards[activeVerb.id]?.stability ?? 0} j)
            </span>
          </div>

          <div style={{ fontSize: 18, fontWeight: 700 }}>{activeVerb.natural[locale]}</div>
          <div style={{ fontSize: 13, color: "var(--ink-secondary)" }}>
            Indice de briques : {activeVerb.literal[locale]} ({activeVerb.auxiliary} ·{" "}
            {activeVerb.valency})
          </div>

          <form onSubmit={handleCheckWriting} style={{ display: "flex", gap: 8 }}>
            <input
              type="text"
              value={writtenText}
              onChange={(e) => setWrittenText(e.target.value)}
              placeholder={translate(locale, "practice.writing.placeholder")}
              lang="de"
              style={{
                flex: 1,
                height: 38,
                padding: "0 12px",
                borderRadius: 8,
                border: "1px solid var(--border-card)",
                background: "var(--canvas-bg)",
                color: "var(--ink-primary)",
              }}
            />
            <button type="submit" className="helle-pill-btn" data-primary="true">
              {translate(locale, "practice.check")}
            </button>
          </form>

          {evaluation ? (
            <div
              style={{
                padding: 12,
                borderRadius: 9,
                background: evaluation.preserveGrammarCredit
                  ? "var(--status-ok-bg)"
                  : "var(--status-warn-bg)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontWeight: 700 }}>
                {translate(locale, evaluation.outcome, { expected: activeVerb.verb })}
              </div>
              <div lang="de" style={{ fontSize: 20, fontWeight: 700 }}>
                {activeVerb.syllables} ({activeVerb.partizipII})
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {([1, 2, 3, 4] as const).map((g) => {
                  const keyMap = {
                    1: "practice.grade.again",
                    2: "practice.grade.hard",
                    3: "practice.grade.good",
                    4: "practice.grade.easy",
                  } as const;
                  return (
                    <button
                      key={g}
                      type="button"
                      className="helle-pill-btn"
                      data-primary={g === evaluation.suggestedFsrsGrade}
                      onClick={() => {
                        onGradeCard(activeVerb.id, g, Date.now() - cardStartedAt);
                        advanceTurn();
                      }}
                    >
                      {translate(locale, keyMap[g])}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </section>
      )}

      {/* Predictive Side-by-Side Contrastive Confusion Card */}
      <section className="helle-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--morph-dual)" }}>
          {translate(locale, "practice.confusion.badge")}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[topConfusionPair.left, topConfusionPair.right].map((item) => (
            <div
              key={item.id}
              style={{
                padding: 12,
                borderRadius: 9,
                background: "var(--canvas-bg)",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <strong lang="de" style={{ fontSize: 18 }}>
                  {item.syllables}
                </strong>
                <button
                  type="button"
                  className="helle-pill-btn"
                  onClick={() => onPlayAudio(item.verb)}
                >
                  🔊
                </button>
              </div>
              <div style={{ fontWeight: 600 }}>{item.natural[locale]}</div>
              <div style={{ fontSize: 12, color: "var(--ink-secondary)" }} lang="de">
                Perfekt : {item.auxiliary} {item.partizipII}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
