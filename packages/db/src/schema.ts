import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { drizzle, type AsyncRemoteCallback } from "drizzle-orm/sqlite-proxy";

export const fsrsCardsTable = sqliteTable("fsrs_cards", {
  lexemeId: text("lexeme_id").primaryKey(),
  dueIso: text("due_iso").notNull(),
  stability: real("stability").notNull(),
  difficulty: real("difficulty").notNull(),
  elapsedDays: integer("elapsed_days").notNull(),
  scheduledDays: integer("scheduled_days").notNull(),
  reps: integer("reps").notNull(),
  lapses: integer("lapses").notNull(),
  state: integer("state").notNull(),
  lastReviewIso: text("last_review_iso"),
  averageLatencyMs: integer("average_latency_ms").notNull(),
});

export const reviewLogsTable = sqliteTable("review_logs", {
  id: text("id").primaryKey(),
  lexemeId: text("lexeme_id").notNull(),
  grade: integer("grade").notNull(),
  latencyMs: integer("latency_ms").notNull(),
  reviewedAtIso: text("reviewed_at_iso").notNull(),
});

export const confusionEdgesTable = sqliteTable("confusion_edges", {
  pairKey: text("pair_key").primaryKey(),
  leftId: text("left_id").notNull(),
  rightId: text("right_id").notNull(),
  category: text("category").notNull(),
  occurrences: integer("occurrences").notNull(),
  lastSeenIso: text("last_seen_iso").notNull(),
});

export const importedMediaTable = sqliteTable("imported_media", {
  archiveKey: text("archive_key").primaryKey(),
  originalFilename: text("original_filename").notNull(),
  lemmaGuess: text("lemma_guess").notNull(),
  byteLength: integer("byte_length").notNull(),
});

export const learnerSettingsTable = sqliteTable("learner_settings", {
  singletonId: integer("singleton_id").primaryKey(),
  payloadJson: text("payload_json").notNull(),
  updatedAtIso: text("updated_at_iso").notNull(),
});

export const helleDrizzleSchema = {
  fsrsCardsTable,
  reviewLogsTable,
  confusionEdgesTable,
  importedMediaTable,
  learnerSettingsTable,
};

export type HelleSqliteProxyDb = ReturnType<typeof createSqliteProxyDatabase>;

export function createSqliteProxyDatabase(executor: AsyncRemoteCallback) {
  return drizzle(executor, { schema: helleDrizzleSchema });
}
