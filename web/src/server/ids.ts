const LESSON_ID = /^w\d\d-d\d\d$/;
const STEP_ID = /^[a-z0-9][a-z0-9._-]{0,80}$/i;
const WORK_PATH = /^(?!.*\.\.)[A-Za-z0-9._\-/]{1,240}$/;

export function isLessonId(value: string): boolean {
  return LESSON_ID.test(value);
}

export function isStepId(value: string): boolean {
  return STEP_ID.test(value);
}

export function isWorkPath(value: string): boolean {
  return WORK_PATH.test(value) && !value.startsWith("/") && !value.includes("\\");
}

export function safeUserKey(userId: string): string {
  return userId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
}
