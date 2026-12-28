import { query } from "@/lib/db";

export async function readDay(userId: string, localDate: string) {
  const row = await query<{
    new_introduced: number;
    reviews_done: number;
    practice_attempts: number;
    again_count: number;
    sittings_closed: number;
  }>("SELECT * FROM card_day WHERE user_id = $1 AND local_date = $2", [userId, localDate]);
  return (
    row.rows[0] ?? {
      new_introduced: 0,
      reviews_done: 0,
      practice_attempts: 0,
      again_count: 0,
      sittings_closed: 0,
    }
  );
}

export async function bumpDay(
  userId: string,
  localDate: string,
  timezone: string,
  patch: { isNew?: boolean; review?: boolean; practice?: boolean; again?: boolean; sitting?: boolean; session?: boolean },
) {
  await query(
    `INSERT INTO card_day (user_id, local_date, timezone, new_introduced, reviews_done, practice_attempts, again_count, sittings_closed, sessions_started, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW())
     ON CONFLICT (user_id, local_date) DO UPDATE SET
       new_introduced = card_day.new_introduced + EXCLUDED.new_introduced,
       reviews_done = card_day.reviews_done + EXCLUDED.reviews_done,
       practice_attempts = card_day.practice_attempts + EXCLUDED.practice_attempts,
       again_count = card_day.again_count + EXCLUDED.again_count,
       sittings_closed = card_day.sittings_closed + EXCLUDED.sittings_closed,
       sessions_started = card_day.sessions_started + EXCLUDED.sessions_started,
       updated_at = NOW()`,
    [
      userId,
      localDate,
      timezone,
      patch.isNew ? 1 : 0,
      patch.review ? 1 : 0,
      patch.practice ? 1 : 0,
      patch.again ? 1 : 0,
      patch.sitting ? 1 : 0,
      patch.session ? 1 : 0,
    ],
  );
}
