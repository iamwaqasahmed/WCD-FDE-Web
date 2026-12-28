import { randomUUID } from "node:crypto";
import { query } from "@/lib/db";
import { asDate } from "./time";
import type { QueueItem } from "./queue";

export type SessionRow = {
  id: string;
  userId: string;
  status: string;
  mode: string;
  queueKind: string | null;
  topicSlug: string | null;
  clusterId: string | null;
  timezone: string;
  localDate: string;
  weekStart: string;
  affectsFsrs: boolean;
  newIntroduced: number;
  reviewsDone: number;
  attemptsDone: number;
  correctCount: number;
  againCount: number;
  criticalMissCount: number;
  comboCount: number;
  comboTier: number;
  comboBest: number;
  holdReady: boolean;
  missStreak: number;
  score: number;
  won: boolean | null;
  recap: Record<string, unknown>;
};

export type SessionCardRow = {
  position: number;
  cardId: string;
  kind: string;
  reason: string;
  affectsFsrs: boolean;
  status: string;
};

export async function readOpenSession(userId: string): Promise<SessionRow | null> {
  const result = await query("SELECT * FROM card_play_session WHERE user_id = $1 AND status = 'open' LIMIT 1", [userId]);
  return result.rows[0] ? mapSession(result.rows[0]) : null;
}

export async function readSession(userId: string, sessionId: string): Promise<SessionRow | null> {
  const result = await query("SELECT * FROM card_play_session WHERE user_id = $1 AND id = $2", [userId, sessionId]);
  return result.rows[0] ? mapSession(result.rows[0]) : null;
}

export async function readSessionCards(sessionId: string): Promise<SessionCardRow[]> {
  const result = await query<{
    position: number;
    card_id: string;
    kind: string;
    reason: string;
    affects_fsrs: boolean;
    status: string;
  }>("SELECT position, card_id, kind, reason, affects_fsrs, status FROM card_play_session_card WHERE session_id = $1 ORDER BY position", [
    sessionId,
  ]);
  return result.rows.map((row) => ({
    position: row.position,
    cardId: row.card_id,
    kind: row.kind,
    reason: row.reason,
    affectsFsrs: row.affects_fsrs,
    status: row.status,
  }));
}

export async function openSession(input: {
  userId: string;
  mode: string;
  queueKind?: string | null;
  topicSlug?: string | null;
  clusterId?: string | null;
  timezone: string;
  localDate: string;
  weekStart: string;
  affectsFsrs: boolean;
  items: QueueItem[];
}): Promise<SessionRow> {
  const existing = await readOpenSession(input.userId);
  if (existing) {
    await query("UPDATE card_play_session SET status = 'abandoned', ended_at = NOW(), updated_at = NOW() WHERE id = $1", [
      existing.id,
    ]);
  }
  const id = randomUUID();
  await query(
    `INSERT INTO card_play_session (
       id, user_id, status, mode, queue_kind, topic_slug, cluster_id, deck_id, timezone, local_date, week_start, affects_fsrs
     ) VALUES ($1,$2,'open',$3,$4,$5,$6,$6,$7,$8,$9,$10)`,
    [
      id,
      input.userId,
      input.mode,
      input.queueKind ?? null,
      input.topicSlug ?? null,
      input.clusterId ?? null,
      input.timezone,
      input.localDate,
      input.weekStart,
      input.affectsFsrs,
    ],
  );
  for (const [index, item] of input.items.entries()) {
    await query(
      `INSERT INTO card_play_session_card (session_id, position, card_id, kind, reason, affects_fsrs, status, shown_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7, CASE WHEN $8 = 0 THEN NOW() ELSE NULL END)`,
      [id, index, item.cardId, item.kind, item.reason, item.affectsFsrs, index === 0 ? "shown" : "pending", index],
    );
  }
  const created = await readSession(input.userId, id);
  if (!created) throw new Error("Session was not created");
  return created;
}

export async function markCardDone(sessionId: string, position: number) {
  await query(
    "UPDATE card_play_session_card SET status = 'done', done_at = NOW() WHERE session_id = $1 AND position = $2",
    [sessionId, position],
  );
  await query(
    `UPDATE card_play_session_card SET status = 'shown', shown_at = NOW()
     WHERE session_id = $1 AND status = 'pending'
       AND position = (SELECT MIN(position) FROM card_play_session_card WHERE session_id = $1 AND status = 'pending')`,
    [sessionId],
  );
}

export async function appendRetry(sessionId: string, cardId: string) {
  const cards = await readSessionCards(sessionId);
  if (cards.some((card) => card.cardId === cardId && card.reason === "retry" && card.status !== "done")) return;
  const position = cards.length;
  await query(
    `INSERT INTO card_play_session_card (session_id, position, card_id, kind, reason, affects_fsrs, status)
     VALUES ($1,$2,$3,'review','retry',FALSE,'pending')`,
    [sessionId, position, cardId],
  );
}

export async function updateSession(session: SessionRow, patch: Partial<SessionRow>) {
  const next = { ...session, ...patch };
  await query(
    `UPDATE card_play_session SET
       new_introduced = $2, reviews_done = $3, attempts_done = $4, correct_count = $5, again_count = $6,
       critical_miss_count = $7, combo_count = $8, combo_tier = $9, combo_best = $10, hold_ready = $11,
       miss_streak = $12, score = $13, status = $14, won = $15, recap = $16::jsonb, ended_at = $17, updated_at = NOW()
     WHERE id = $1`,
    [
      session.id,
      next.newIntroduced,
      next.reviewsDone,
      next.attemptsDone,
      next.correctCount,
      next.againCount,
      next.criticalMissCount,
      next.comboCount,
      next.comboTier,
      next.comboBest,
      next.holdReady,
      next.missStreak,
      next.score,
      next.status,
      next.won,
      JSON.stringify(next.recap ?? {}),
      next.status === "open" ? null : new Date(),
    ],
  );
}

function mapSession(row: Record<string, unknown>): SessionRow {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    status: String(row.status),
    mode: String(row.mode),
    queueKind: (row.queue_kind as string | null) ?? null,
    topicSlug: (row.topic_slug as string | null) ?? null,
    clusterId: (row.cluster_id as string | null) ?? null,
    timezone: String(row.timezone),
    localDate: String(row.local_date).slice(0, 10),
    weekStart: String(row.week_start).slice(0, 10),
    affectsFsrs: Boolean(row.affects_fsrs),
    newIntroduced: Number(row.new_introduced),
    reviewsDone: Number(row.reviews_done),
    attemptsDone: Number(row.attempts_done),
    correctCount: Number(row.correct_count),
    againCount: Number(row.again_count),
    criticalMissCount: Number(row.critical_miss_count),
    comboCount: Number(row.combo_count),
    comboTier: Number(row.combo_tier),
    comboBest: Number(row.combo_best),
    holdReady: Boolean(row.hold_ready),
    missStreak: Number(row.miss_streak),
    score: Number(row.score),
    won: row.won == null ? null : Boolean(row.won),
    recap: (row.recap as Record<string, unknown>) ?? {},
  };
}

export { asDate };
