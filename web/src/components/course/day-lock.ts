import type { CatalogLesson } from "@/content/types";

export function dayNumber(lesson: number): string {
  return String(lesson).padStart(2, "0");
}

export function lessonBefore(lessons: CatalogLesson[], id: string): CatalogLesson | null {
  const ordered = [...lessons].sort((a, b) => a.module - b.module || a.lesson - b.lesson);
  const index = ordered.findIndex((lesson) => lesson.id === id);
  if (index <= 0) return null;
  return ordered[index - 1];
}

export function opensWhen(lesson: CatalogLesson, previous: CatalogLesson | null): string {
  if (lesson.id === "w02-d01") return "Opens when Day 5 of Week 1 checks pass";
  if (!previous) return "Opens when the previous day checks pass";
  return `Opens when Day ${previous.lesson} checks pass`;
}
