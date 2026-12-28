import { query } from "@/lib/db";

export async function readWeek(userId: string, weekStart: string) {
  const row = await query<{
    goal_target: number;
    sittings_closed: number;
    goal_met: boolean;
    leave_used: boolean;
  }>("SELECT * FROM card_week WHERE user_id = $1 AND week_start = $2", [userId, weekStart]);
  return row.rows[0] ?? { goal_target: 3, sittings_closed: 0, goal_met: false, leave_used: false };
}

export async function bumpWeek(userId: string, weekStart: string, timezone: string, target: number) {
  await query(
    `INSERT INTO card_week (user_id, week_start, timezone, goal_target, sittings_closed, goal_met, goal_met_at, updated_at)
     VALUES ($1,$2,$3,$4,1, 1 >= $4, CASE WHEN 1 >= $4 THEN NOW() ELSE NULL END, NOW())
     ON CONFLICT (user_id, week_start) DO UPDATE SET
       sittings_closed = card_week.sittings_closed + 1,
       goal_met = (card_week.sittings_closed + 1) >= card_week.goal_target,
       goal_met_at = CASE WHEN (card_week.sittings_closed + 1) >= card_week.goal_target THEN COALESCE(card_week.goal_met_at, NOW()) ELSE card_week.goal_met_at END,
       updated_at = NOW()`,
    [userId, weekStart, timezone, target],
  );
}

export async function readBests(userId: string) {
  const result = await query<{ best_key: string; scope_id: string; value_num: number }>(
    "SELECT best_key, scope_id, value_num FROM card_personal_best WHERE user_id = $1",
    [userId],
  );
  return result.rows.map((row) => ({ key: row.best_key, scopeId: row.scope_id, value: row.value_num }));
}

export async function writeBest(userId: string, key: string, scopeId: string, value: number, sessionId: string) {
  await query(
    `INSERT INTO card_personal_best (user_id, best_key, scope_id, value_num, session_id, achieved_at, updated_at)
     VALUES ($1,$2,$3,$4,$5,NOW(),NOW())
     ON CONFLICT (user_id, best_key, scope_id) DO UPDATE SET
       value_num = GREATEST(card_personal_best.value_num, EXCLUDED.value_num),
       session_id = CASE WHEN EXCLUDED.value_num > card_personal_best.value_num THEN EXCLUDED.session_id ELSE card_personal_best.session_id END,
       achieved_at = CASE WHEN EXCLUDED.value_num > card_personal_best.value_num THEN NOW() ELSE card_personal_best.achieved_at END,
       updated_at = NOW()`,
    [userId, key, scopeId, value, sessionId],
  );
}
