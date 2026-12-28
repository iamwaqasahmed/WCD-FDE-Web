import { query } from "@/lib/db";
import { isGuestId } from "@/lib/guest";

const tables = [
  "card_learner",
  "card_state",
  "card_play_session",
  "card_review",
  "card_attempt",
  "card_day",
  "card_week",
  "card_quest_day",
  "card_personal_best",
  "card_mastery_snapshot",
  "card_mastery_current",
];

export async function claimGuestCards(userId: string, guestId: string) {
  if (!isGuestId(guestId) || userId === guestId) return;
  const owned = await query("SELECT 1 FROM card_learner WHERE user_id = $1 LIMIT 1", [userId]);
  if ((owned.rowCount ?? 0) > 0) return;
  const guest = await query("SELECT 1 FROM card_learner WHERE user_id = $1 LIMIT 1", [guestId]);
  if ((guest.rowCount ?? 0) === 0) return;
  for (const table of tables) {
    await query(`UPDATE ${table} SET user_id = $1 WHERE user_id = $2`, [userId, guestId]);
  }
}
