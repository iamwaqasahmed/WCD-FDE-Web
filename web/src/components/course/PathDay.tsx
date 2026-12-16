import type { CatalogLesson } from "@/content/types";
import { dayNumber } from "./day-lock";

export function PathDay({ lesson }: { lesson: CatalogLesson }) {
  return (
    <div className="flex items-start gap-3 px-1 py-2">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-sm font-bold text-pine tabular-nums">
        {dayNumber(lesson.lesson)}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">
          Day {lesson.lesson}
          <span className="text-ink-soft"> · </span>
          {lesson.title}
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{lesson.summary}</span>
      </span>
    </div>
  );
}
