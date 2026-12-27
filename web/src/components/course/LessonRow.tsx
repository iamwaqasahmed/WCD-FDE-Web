import { ButtonLink } from "@/components/ui/Button";
import { CheckMark, LockMark } from "@/components/ui/marks";
import { StatusPill } from "@/components/ui/StatusPill";
import type { CatalogLesson } from "@/content/types";
import { DaySyllabus } from "./DaySyllabus";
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
    <li className={`rounded-xl ${highlight ? "shadow-[inset_3px_0_0_var(--color-pine)]" : ""}`}>
      <div
        className={`group grid gap-3 rounded-xl px-2 py-3.5 transition-colors duration-200 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center ${
          highlight ? "bg-pine-mist" : locked ? "" : "hover:bg-paper-2/90"
        }`}
      >
        <DayMark lesson={lesson} current={current} />
        <div className="min-w-0 sm:pl-1">
          <p className={`font-semibold ${locked ? "text-ink-soft" : "text-ink"}`}>{lesson.title}</p>
          <p className="mt-0.5 text-sm leading-snug text-ink-soft">{lesson.summary}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        {lesson.passed ? <StatusPill tone="pine">Passed</StatusPill> : null}
        {!lesson.passed && started && !locked ? <StatusPill tone="pine">In progress</StatusPill> : null}
        {!lesson.passed && !started && !locked ? <StatusPill tone="quiet">Ready</StatusPill> : null}
        {locked ? (
          <p className="inline-flex max-w-56 items-start gap-1.5 text-sm font-semibold leading-snug text-lock">
            <LockMark className="mt-0.5 size-3.5 shrink-0" />
            {opensWhen(lesson, previous)}
          </p>
        ) : (
          <>
            <ButtonLink href={`/lectures/${lesson.id}?mode=core`} variant="quiet">
              Story
            </ButtonLink>
            <ButtonLink href="/topics" variant="quiet">
              Topics
            </ButtonLink>
            <ButtonLink
              href={`/lessons/${lesson.id}`}
              variant={current && !lesson.passed ? "primary" : "quiet"}
              className={current && !lesson.passed ? "shadow-sm" : ""}
            >
              {lesson.passed ? "Review" : current ? "Continue" : "Open"}
            </ButtonLink>
          </>
        )}
        </div>
      </div>
      <DaySyllabus lesson={lesson} />
    </li>
  );
}

function DayMark({ lesson, current }: { lesson: CatalogLesson; current: boolean }) {
  const day = String(lesson.lesson).padStart(2, "0");
  const face = lesson.locked
    ? "border border-line bg-lock-wash text-lock"
    : lesson.passed
      ? "bg-pine text-on-pine"
      : current
        ? "bg-paper-raised text-pine ring-2 ring-pine shadow-sm"
        : "border border-line bg-paper-raised text-ink group-hover:border-pine/30";
  return (
    <span
      className={`relative flex size-11 items-center justify-center rounded-xl text-sm font-bold tabular-nums ${face}`}
    >
      {lesson.passed ? <CheckMark className="size-4" aria-hidden /> : day}
      {lesson.locked ? <span className="sr-only">Day {day}, locked</span> : null}
      {lesson.passed ? <span className="sr-only">Day {day}, passed</span> : null}
      {!lesson.passed && !lesson.locked ? <span className="sr-only">Day {day}</span> : null}
    </span>
  );
}