import { query } from "@/lib/db";
import { isTimeZone, localDate, weekStart } from "./time";

export type CardLearner = {
  timezone: string;
  desiredRetention: number;
  newCardsPerDay: number;
  weeklyGoalTarget: number;
  weeksKept: number;
  fieldLeaves: number;
  lastTopicSlug: string | null;
  lastClusterId: string | null;
  lastMode: string | null;
  lastSessionId: string | null;
  standing: string;
  diagnosticDone: boolean;
};

const emptyLearner: CardLearner = {
  timezone: "UTC",
  desiredRetention: 0.9,
  newCardsPerDay: 10,
  weeklyGoalTarget: 3,
  weeksKept: 0,
  fieldLeaves: 0,
  lastTopicSlug: null,
  lastClusterId: null,
  lastMode: null,
  lastSessionId: null,
  standing: "unseen",
  diagnosticDone: false,
};

export async function readLearner(userId: string): Promise<CardLearner> {
  const row = await query<{
    timezone: string;
    desired_retention: number;
    new_cards_per_day: number;
    weekly_goal_target: number;
    weeks_kept: number;
    field_leaves: number;
    last_topic_slug: string | null;
    last_cluster_id: string | null;
    last_mode: string | null;
    last_session_id: string | null;
    standing: string;
    diagnostic_done: boolean;
  }>("SELECT * FROM card_learner WHERE user_id = $1", [userId]);
  const current = row.rows[0];
  if (!current) return emptyLearner;
  return {
    timezone: current.timezone,
    desiredRetention: current.desired_retention,
    newCardsPerDay: current.new_cards_per_day,
    weeklyGoalTarget: current.weekly_goal_target,
    weeksKept: current.weeks_kept,
    fieldLeaves: current.field_leaves,
    lastTopicSlug: current.last_topic_slug,
    lastClusterId: current.last_cluster_id,
    lastMode: current.last_mode,
    lastSessionId: current.last_session_id,
    standing: current.standing,
    diagnosticDone: current.diagnostic_done,
  };
}

export async function ensureLearner(userId: string, timezone?: string): Promise<CardLearner> {
  const zone = timezone && isTimeZone(timezone) ? timezone : "UTC";
  await query(
    `INSERT INTO card_learner (user_id, timezone, updated_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (user_id) DO NOTHING`,
    [userId, zone],
  );
  return readLearner(userId);
}

export async function updateLearner(
  userId: string,
  patch: Partial<{
    timezone: string;
    weeklyGoalTarget: number;
    lastTopicSlug: string | null;
    lastClusterId: string | null;
    lastMode: string | null;
    lastSessionId: string | null;
    standing: string;
    diagnosticDone: boolean;
    weeksKept: number;
    fieldLeaves: number;
  }>,
): Promise<CardLearner> {
  const current = await ensureLearner(userId, patch.timezone);
  await query(
    `UPDATE card_learner SET
       timezone = $2,
       weekly_goal_target = $3,
       last_topic_slug = $4,
       last_cluster_id = $5,
       last_mode = $6,
       last_session_id = $7,
       standing = $8,
       diagnostic_done = $9,
       weeks_kept = $10,
       field_leaves = $11,
       updated_at = NOW()
     WHERE user_id = $1`,
    [
      userId,
      patch.timezone && isTimeZone(patch.timezone) ? patch.timezone : current.timezone,
      patch.weeklyGoalTarget ?? current.weeklyGoalTarget,
      patch.lastTopicSlug === undefined ? current.lastTopicSlug : patch.lastTopicSlug,
      patch.lastClusterId === undefined ? current.lastClusterId : patch.lastClusterId,
      patch.lastMode === undefined ? current.lastMode : patch.lastMode,
      patch.lastSessionId === undefined ? current.lastSessionId : patch.lastSessionId,
      patch.standing ?? current.standing,
      patch.diagnosticDone ?? current.diagnosticDone,
      patch.weeksKept ?? current.weeksKept,
      patch.fieldLeaves ?? current.fieldLeaves,
    ],
  );
  return readLearner(userId);
}

export function learnerDay(learner: CardLearner, now = new Date()) {
  const date = localDate(now, learner.timezone);
  return { localDate: date, weekStart: weekStart(date) };
}
