import { createEmptyCard, fsrs, Rating, type Card, type Grade } from "ts-fsrs";
import type { CefrLevel } from "@helle/corpus";

const scheduler = fsrs({
  request_retention: 0.9,
  maximum_interval: 365,
});

export interface FsrsCardRecord {
  lexemeId: string;
  dueIso: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: number;
  lastReviewIso?: string;
  averageLatencyMs: number;
}

function toTsFsrsCard(rec: FsrsCardRecord): Card {
  return {
    due: new Date(rec.dueIso),
    stability: rec.stability,
    difficulty: rec.difficulty,
    elapsed_days: rec.elapsedDays,
    scheduled_days: rec.scheduledDays,
    reps: rec.reps,
    lapses: rec.lapses,
    state: rec.state,
    last_review: rec.lastReviewIso ? new Date(rec.lastReviewIso) : undefined,
  };
}

export function createInitialFsrsRecord(lexemeId: string, now = new Date()): FsrsCardRecord {
  const empty = createEmptyCard(now);
  return {
    lexemeId,
    dueIso: empty.due.toISOString(),
    stability: empty.stability,
    difficulty: empty.difficulty,
    elapsedDays: empty.elapsed_days,
    scheduledDays: empty.scheduled_days,
    reps: empty.reps,
    lapses: empty.lapses,
    state: empty.state,
    averageLatencyMs: 0,
  };
}

export function reviewFsrsRecord(
  record: FsrsCardRecord,
  grade: 1 | 2 | 3 | 4,
  latencyMs: number,
  now = new Date(),
): FsrsCardRecord {
  const ratingMap: Record<1 | 2 | 3 | 4, Grade> = {
    1: Rating.Again,
    2: Rating.Hard,
    3: Rating.Good,
    4: Rating.Easy,
  };

  // Speed-dyslexia latency weighting: very slow successful recall (> 8500ms) downgrades Easy -> Good
  let effectiveGrade = grade;
  if (grade === 4 && latencyMs > 8500) {
    effectiveGrade = 3;
  }

  const next = scheduler.next(toTsFsrsCard(record), now, ratingMap[effectiveGrade]);
  const c = next.card;
  const prevAvg = record.averageLatencyMs || latencyMs;

  return {
    lexemeId: record.lexemeId,
    dueIso: c.due.toISOString(),
    stability: Number(c.stability.toFixed(4)),
    difficulty: Number(c.difficulty.toFixed(4)),
    elapsedDays: c.elapsed_days,
    scheduledDays: c.scheduled_days,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    lastReviewIso: now.toISOString(),
    averageLatencyMs: Math.round(prevAvg * 0.7 + latencyMs * 0.3),
  };
}

export function seedCalibrationPriors(
  knownLexemeIds: string[],
  cefrLookup: (id: string) => CefrLevel,
  now = new Date(),
): FsrsCardRecord[] {
  const stabilityByCefr: Record<CefrLevel, number> = {
    A1: 28,
    A2: 18,
    B1: 11,
    B2: 7,
    C1: 5,
  };

  return knownLexemeIds.map((id) => {
    const level = cefrLookup(id);
    const stab = stabilityByCefr[level];
    const future = new Date(now.getTime() + stab * 86_400_000);
    return {
      lexemeId: id,
      dueIso: future.toISOString(),
      stability: stab,
      difficulty: 4.2,
      elapsedDays: stab,
      scheduledDays: stab,
      reps: 3,
      lapses: 0,
      state: 2,
      lastReviewIso: now.toISOString(),
      averageLatencyMs: 2200,
    };
  });
}
