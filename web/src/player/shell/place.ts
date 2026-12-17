export function courseDay(module: number, lesson: number): number {
  return (module - 1) * 5 + lesson;
}
