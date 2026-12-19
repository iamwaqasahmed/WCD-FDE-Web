import { query } from "@/lib/db";
import { isLessonId, isStepId } from "./ids";

export type LessonProgress = {
  current: string | null;
  done: string[];
};

export type CourseProgress = {
  lastLessonId: string | null;
  lessons: Record<string, LessonProgress>;
};

type ProgressRow = {
  lesson_id: string;
  current_step_id: string | null;
  completed_step_ids: string[] | string;
};

function asDone(value: string[] | string): string[] {
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string");
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export async function readProgress(userId: string): Promise<CourseProgress> {
  const [state, rows] = await Promise.all([
    query<{ last_lesson_id: string | null }>("SELECT last_lesson_id FROM course_state WHERE user_id = $1", [userId]),
    query<ProgressRow>(
      "SELECT lesson_id, current_step_id, completed_step_ids FROM course_lesson_progress WHERE user_id = $1",
      [userId],
    ),
  ]);
  const lessons: Record<string, LessonProgress> = {};
  for (const row of rows.rows) {
    lessons[row.lesson_id] = { current: row.current_step_id, done: asDone(row.completed_step_ids) };
  }
  return { lastLessonId: state.rows[0]?.last_lesson_id ?? null, lessons };
}

export async function startedLessonIds(userId: string): Promise<string[]> {
  const progress = await readProgress(userId);
  return Object.keys(progress.lessons);
}

async function touchState(userId: string, lessonId: string) {
  await query(
    `INSERT INTO course_state (user_id, last_lesson_id, updated_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (user_id) DO UPDATE SET last_lesson_id = EXCLUDED.last_lesson_id, updated_at = NOW()`,
    [userId, lessonId],
  );
}

export async function focusStep(userId: string, lessonId: string, stepId: string): Promise<CourseProgress | { error: string }> {
  if (!isLessonId(lessonId) || !isStepId(stepId)) return { error: "Unknown step." };
  await query(
    `INSERT INTO course_lesson_progress (user_id, lesson_id, current_step_id, completed_step_ids, updated_at)
     VALUES ($1, $2, $3, '[]'::jsonb, NOW())
     ON CONFLICT (user_id, lesson_id)
     DO UPDATE SET current_step_id = EXCLUDED.current_step_id, updated_at = NOW()`,
    [userId, lessonId, stepId],
  );
  await touchState(userId, lessonId);
  return readProgress(userId);
}

export async function completeStep(
  userId: string,
  lessonId: string,
  stepId: string,
  nextId: string | null,
): Promise<CourseProgress | { error: string }> {
  if (!isLessonId(lessonId) || !isStepId(stepId)) return { error: "Unknown step." };
  if (nextId && !isStepId(nextId)) return { error: "Unknown step." };
  const current = await readProgress(userId);
  const done = new Set(current.lessons[lessonId]?.done ?? []);
  done.add(stepId);
  const nextCurrent = nextId ?? stepId;
  await query(
    `INSERT INTO course_lesson_progress (user_id, lesson_id, current_step_id, completed_step_ids, updated_at)
     VALUES ($1, $2, $3, $4::jsonb, NOW())
     ON CONFLICT (user_id, lesson_id)
     DO UPDATE SET current_step_id = EXCLUDED.current_step_id,
                   completed_step_ids = EXCLUDED.completed_step_ids,
                   updated_at = NOW()`,
    [userId, lessonId, nextCurrent, JSON.stringify([...done])],
  );
  await touchState(userId, lessonId);
  return readProgress(userId);
}

export async function importProgress(userId: string, incoming: CourseProgress): Promise<CourseProgress> {
  const existing = await readProgress(userId);
  if (existing.lastLessonId || Object.keys(existing.lessons).length > 0) return existing;
  for (const [lessonId, lesson] of Object.entries(incoming.lessons ?? {})) {
    if (!isLessonId(lessonId)) continue;
    const done = (lesson.done ?? []).filter(isStepId);
    const current = lesson.current && isStepId(lesson.current) ? lesson.current : (done[done.length - 1] ?? null);
    await query(
      `INSERT INTO course_lesson_progress (user_id, lesson_id, current_step_id, completed_step_ids, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW())
       ON CONFLICT (user_id, lesson_id) DO NOTHING`,
      [userId, lessonId, current, JSON.stringify(done)],
    );
  }
  if (incoming.lastLessonId && isLessonId(incoming.lastLessonId)) {
    await touchState(userId, incoming.lastLessonId);
  }
  return readProgress(userId);
}
