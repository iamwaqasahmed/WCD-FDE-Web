import { query } from "@/lib/db";
import { isLessonId } from "./ids";

export async function hasPassed(userId: string, lessonId: string): Promise<boolean> {
  if (!isLessonId(lessonId)) return false;
  const result = await query("SELECT 1 FROM course_pass WHERE user_id = $1 AND lesson_id = $2", [userId, lessonId]);
  return (result.rowCount ?? 0) > 0;
}

export async function passedIds(userId: string): Promise<Set<string>> {
  const result = await query<{ lesson_id: string }>("SELECT lesson_id FROM course_pass WHERE user_id = $1", [userId]);
  return new Set(result.rows.map((row) => row.lesson_id));
}

export async function writePass(userId: string, lessonId: string, lines: string[]): Promise<void> {
  if (!isLessonId(lessonId)) return;
  await query(
    `INSERT INTO course_pass (user_id, lesson_id, passed_at, lines)
     VALUES ($1, $2, NOW(), $3::jsonb)
     ON CONFLICT (user_id, lesson_id)
     DO UPDATE SET passed_at = NOW(), lines = EXCLUDED.lines`,
    [userId, lessonId, JSON.stringify(lines)],
  );
}

export async function clearPass(userId: string, lessonId: string): Promise<void> {
  if (!isLessonId(lessonId)) return;
  await query("DELETE FROM course_pass WHERE user_id = $1 AND lesson_id = $2", [userId, lessonId]);
}
