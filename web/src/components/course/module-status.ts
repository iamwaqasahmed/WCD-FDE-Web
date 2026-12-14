export type ModuleStanding = "here" | "done" | "ahead" | "open";

export function moduleStanding(
  lessons: { locked: boolean; passed: boolean }[],
  here: boolean,
): ModuleStanding {
  if (lessons.length > 0 && lessons.every((lesson) => lesson.passed)) return "done";
  if (here) return "here";
  if (lessons.every((lesson) => lesson.locked)) return "ahead";
  return "open";
}
