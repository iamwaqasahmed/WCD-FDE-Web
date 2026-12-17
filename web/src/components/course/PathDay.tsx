import Link from "next/link";
import type { CatalogLesson } from "@/content/types";
import { CheckMark, LockMark } from "@/components/ui/marks";
import { dayNumber, opensWhen } from "./day-lock";

export function PathDay({ lesson, previous }: { lesson: CatalogLesson; previous: CatalogLesson | null }) {
  const body = (
    <>
      <DayMark lesson={lesson} />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">
          Day {lesson.lesson}
          <span className="text-ink-soft"> · </span>
          {lesson.title}
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
          {lesson.locked ? opensWhen(lesson, previous) : lesson.summary}
        </span>
      </span>
    </>
  );

  if (lesson.locked) {
    return <div className="flex items-start gap-3 rounded-xl px-1 py-2">{body}</div>;
  }

  return (
    <Link href={`/lessons/${lesson.id}`} className="focus-ring flex items-start gap-3 rounded-xl px-1 py-2 hover:bg-paper-2">
      {body}
    </Link>
  );
}

function DayMark({ lesson }: { lesson: CatalogLesson }) {
  if (lesson.passed) {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-pine text-on-pine">
        <CheckMark className="size-4" />
        <span className="sr-only">Passed</span>
      </span>
    );
  }
  if (lesson.locked) {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lock-wash text-lock">
        <LockMark className="size-4" />
        <span className="sr-only">Locked</span>
      </span>
    );
  }
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-sm font-bold text-pine tabular-nums">
      {dayNumber(lesson.lesson)}
    </span>
  );
}
