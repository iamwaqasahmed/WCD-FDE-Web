import { ButtonLink } from "@/components/ui/Button";
import { CheckMark, LockMark } from "@/components/ui/marks";
import type { CatalogLesson } from "@/content/types";
import { opensWhen } from "./day-lock";

export function LessonRow({
  lesson,
  current,
  started,
  previous,
}: {
  lesson: CatalogLesson;
  current: boolean;
  started: boolean;
  previous: CatalogLesson | null;
}) {
  const locked = lesson.locked;
  const highlight = !locked && current;

  return (
    <li className={highlight ? "bg-pine-mist/70" : ""}>
      <div className="grid gap-3 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
        <DayMark lesson={lesson} current={current} />
        <div className="min-w-0">
          <p className={`font-semibold ${locked ? "text-ink-soft" : "text-ink"}`}>{lesson.title}</p>
          <p className="mt-0.5 text-sm leading-snug text-ink-soft">{lesson.summary}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          {lesson.passed ? <p className="text-sm font-semibold text-pine">Passed</p> : null}
          {!lesson.passed && started && !locked ? <p className="text-sm font-semibold text-pine">In progress</p> : null}
          {!lesson.passed && !started && !locked ? <p className="text-sm text-ink-soft">Ready</p> : null}
          {locked ? (
            <p className="inline-flex max-w-56 items-start gap-1.5 text-sm font-semibold leading-snug text-lock">
              <LockMark className="mt-0.5 size-3.5 shrink-0" />
              {opensWhen(lesson, previous)}
            </p>
          ) : (
            <ButtonLink href={`/lessons/${lesson.id}`} variant={current && !lesson.passed ? "primary" : "quiet"}>
              {lesson.passed ? "Review" : current ? "Continue" : "Open"}
            </ButtonLink>
          )}
        </div>
      </div>
    </li>
  );
}

function DayMark({ lesson, current }: { lesson: CatalogLesson; current: boolean }) {
  const day = String(lesson.lesson).padStart(2, "0");
  const face = lesson.locked
    ? "border border-line bg-lock-wash text-lock"
    : lesson.passed
      ? "bg-pine-fill text-on-pine"
      : current
        ? "bg-paper-raised text-pine ring-2 ring-pine"
        : "border border-line bg-paper-raised text-ink";
  return (
    <span className={`relative flex size-11 items-center justify-center rounded-lg text-sm font-bold tabular-nums ${face}`}>
      {lesson.passed ? <CheckMark className="size-4" aria-hidden /> : day}
      {lesson.locked ? <span className="sr-only">Day {day}, locked</span> : null}
      {lesson.passed ? <span className="sr-only">Day {day}, passed</span> : null}
      {!lesson.passed && !lesson.locked ? <span className="sr-only">Day {day}</span> : null}
    </span>
  );
}
