import { findCard } from "@/content/cards/catalog";
import { query } from "@/lib/db";
import { asDate } from "./time";
import type { StoredCard } from "./fsrs";

export type CardStateRow = StoredCard & {
  cardId: string;
  topicSlug: string;
  clusterId: string;
  cardType: string;
  introducedAt: Date;
  lastRating: number | null;
  lastCorrect: boolean | null;
};

export async function readStates(userId: string): Promise<CardStateRow[]> {
  const result = await query<{
    card_id: string;
    topic_slug: string;
    cluster_id: string;
    card_type: string;
    stability: number;
    difficulty: number;
    due_at: Date | string;
    last_review_at: Date | string | null;
    reps: number;
    lapses: number;
    scheduled_days: number;
    learning_step: number;
    state: number;
    schedule_status: string;
    introduced_at: Date | string;
    last_rating: number | null;
    last_correct: boolean | null;
  }>("SELECT * FROM card_state WHERE user_id = $1 AND suspended = FALSE", [userId]);
  return result.rows.filter((row) => findCard(row.card_id)).map((row) => ({
    cardId: row.card_id,
    topicSlug: row.topic_slug,
    clusterId: row.cluster_id,
    cardType: row.card_type,
    stability: row.stability,
    difficulty: row.difficulty,
    dueAt: asDate(row.due_at) ?? new Date(),
    lastReviewAt: asDate(row.last_review_at),
    reps: row.reps,
    lapses: row.lapses,
    scheduledDays: row.scheduled_days,
    learningStep: row.learning_step,
    state: row.state,
    scheduleStatus: row.schedule_status,
    introducedAt: asDate(row.introduced_at) ?? new Date(),
    lastRating: row.last_rating,
    lastCorrect: row.last_correct,
  }));
}

export async function readState(userId: string, cardId: string): Promise<CardStateRow | null> {
  const rows = await readStates(userId);
  return rows.find((row) => row.cardId === cardId) ?? null;
}

export async function writeState(
  userId: string,
  card: {
    cardId: string;
    topicSlug: string;
    clusterId: string;
    cardType: string;
    introducedAt: Date;
    lastRating: number;
    lastCorrect: boolean;
  } & StoredCard,
) {
  await query(
    `INSERT INTO card_state (
       user_id, card_id, topic_slug, cluster_id, card_type, stability, difficulty, due_at, last_review_at,
       reps, lapses, scheduled_days, learning_step, state, schedule_status, introduced_at, last_rating, last_correct, updated_at
     ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,NOW())
     ON CONFLICT (user_id, card_id) DO UPDATE SET
       stability = EXCLUDED.stability,
       difficulty = EXCLUDED.difficulty,
       due_at = EXCLUDED.due_at,
       last_review_at = EXCLUDED.last_review_at,
       reps = EXCLUDED.reps,
       lapses = EXCLUDED.lapses,
       scheduled_days = EXCLUDED.scheduled_days,
       learning_step = EXCLUDED.learning_step,
       state = EXCLUDED.state,
       schedule_status = EXCLUDED.schedule_status,
       last_rating = EXCLUDED.last_rating,
       last_correct = EXCLUDED.last_correct,
       updated_at = NOW()`,
    [
      userId,
      card.cardId,
      card.topicSlug,
      card.clusterId,
      card.cardType,
      card.stability,
      card.difficulty,
      card.dueAt,
      card.lastReviewAt,
      card.reps,
      card.lapses,
      card.scheduledDays,
      card.learningStep,
      card.state,
      card.scheduleStatus,
      card.introducedAt,
      card.lastRating,
      card.lastCorrect,
    ],
  );
}
