import { query } from "@/lib/db";
import { isGuestId } from "@/lib/guest";
import { claimGuestCards } from "@/server/cards/claim";

export async function ensureGuestUser(guestId: string): Promise<void> {
  if (!isGuestId(guestId)) return;
  await query(
    `INSERT INTO "user" ("id", "name", "email", "emailVerified", "createdAt", "updatedAt")
     VALUES ($1, 'Guest', $2, FALSE, NOW(), NOW())
     ON CONFLICT DO NOTHING`,
    [guestId, `${guestId}@guest.invalid`],
  );
}

export async function claimGuestProgress(userId: string, guestId: string): Promise<void> {
  if (!isGuestId(guestId) || userId === guestId) return;
  await ensureGuestUser(guestId);
  await claimGuestCards(userId, guestId);

  const owned = await query("SELECT 1 FROM course_pass WHERE user_id = $1 LIMIT 1", [userId]);
  const started = await query("SELECT 1 FROM course_lesson_progress WHERE user_id = $1 LIMIT 1", [userId]);
  if ((owned.rowCount ?? 0) > 0 || (started.rowCount ?? 0) > 0) return;

  await query(
    `INSERT INTO course_state (user_id, last_lesson_id, updated_at)
     SELECT $1, last_lesson_id, NOW() FROM course_state WHERE user_id = $2
     ON CONFLICT (user_id) DO UPDATE SET last_lesson_id = EXCLUDED.last_lesson_id, updated_at = NOW()`,
    [userId, guestId],
  );
  await query(
    `INSERT INTO course_lesson_progress (user_id, lesson_id, current_step_id, completed_step_ids, updated_at)
     SELECT $1, lesson_id, current_step_id, completed_step_ids, NOW()
     FROM course_lesson_progress WHERE user_id = $2
     ON CONFLICT (user_id, lesson_id) DO NOTHING`,
    [userId, guestId],
  );
  await query(
    `INSERT INTO course_pass (user_id, lesson_id, passed_at, lines)
     SELECT $1, lesson_id, passed_at, lines FROM course_pass WHERE user_id = $2
     ON CONFLICT (user_id, lesson_id) DO NOTHING`,
    [userId, guestId],
  );
  await query(
    `INSERT INTO course_work_file (user_id, lesson_id, path, content, updated_at)
     SELECT $1, lesson_id, path, content, NOW() FROM course_work_file WHERE user_id = $2
     ON CONFLICT (user_id, lesson_id, path) DO NOTHING`,
    [userId, guestId],
  );
  await query(
    `INSERT INTO book_progress (user_id, last_slug, last_heading, completed_slugs, choices, theme, type_size, mode, updated_at)
     SELECT $1, last_slug, last_heading, completed_slugs, choices, theme, type_size, mode, NOW() FROM book_progress WHERE user_id = $2
     ON CONFLICT (user_id) DO NOTHING`,
    [userId, guestId],
  );
  await query(
    `INSERT INTO library_progress (user_id, last_slug, studied_slugs, path_id, updated_at)
     SELECT $1, last_slug, studied_slugs, path_id, NOW() FROM library_progress WHERE user_id = $2
     ON CONFLICT (user_id) DO NOTHING`,
    [userId, guestId],
  );
}
