import { query } from "@/lib/db";
import { isLessonId, isWorkPath } from "./ids";

export async function listWorkFiles(userId: string, lessonId: string): Promise<string[]> {
  if (!isLessonId(lessonId)) return [];
  const result = await query<{ path: string }>(
    "SELECT path FROM course_work_file WHERE user_id = $1 AND lesson_id = $2 ORDER BY path",
    [userId, lessonId],
  );
  return result.rows.map((row) => row.path);
}

export async function readWorkFile(userId: string, lessonId: string, file: string): Promise<string | null> {
  if (!isLessonId(lessonId) || !isWorkPath(file)) return null;
  const result = await query<{ content: string }>(
    "SELECT content FROM course_work_file WHERE user_id = $1 AND lesson_id = $2 AND path = $3",
    [userId, lessonId, file],
  );
  return result.rows[0]?.content ?? null;
}

export async function writeWorkFile(userId: string, lessonId: string, file: string, content: string): Promise<void> {
  if (!isLessonId(lessonId) || !isWorkPath(file)) return;
  await query(
    `INSERT INTO course_work_file (user_id, lesson_id, path, content, updated_at)
     VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (user_id, lesson_id, path)
     DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`,
    [userId, lessonId, file, content],
  );
}

export async function replaceWorkFiles(
  userId: string,
  lessonId: string,
  files: { path: string; content: string }[],
): Promise<void> {
  if (!isLessonId(lessonId)) return;
  const client = await (await import("@/lib/db")).getPool().connect();
  try {
    await client.query("BEGIN");
    await client.query("DELETE FROM course_work_file WHERE user_id = $1 AND lesson_id = $2", [userId, lessonId]);
    for (const file of files) {
      if (!isWorkPath(file.path)) continue;
      await client.query(
        `INSERT INTO course_work_file (user_id, lesson_id, path, content, updated_at)
         VALUES ($1, $2, $3, $4, NOW())`,
        [userId, lessonId, file.path, file.content],
      );
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
