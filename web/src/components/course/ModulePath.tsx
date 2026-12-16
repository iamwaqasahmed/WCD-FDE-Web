import Link from "next/link";
import { CheckMark } from "@/components/ui/marks";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { dayNumber, lessonBefore, lockedDayName, spineLockLine } from "./day-lock";

const weekBar: Record<number, string> = {
  1: "bg-pine",
  2: "bg-[#0f5c62]",
  3: "bg-gold",
  4: "bg-clay",
};

export function ModulePath({
  modules,
  lessons,
  continueId,
}: {
  modules: CourseModule[];
  lessons: CatalogLesson[];
  continueId: string | null;
}) {
  return (
    <ol className="mt-4 grid gap-5">
      {modules.map((module) => {
        const days = lessons
          .filter((lesson) => lesson.module === module.number)
          .sort((a, b) => a.lesson - b.lesson);
        const locked = days.filter((lesson) => lesson.locked);
        return (
          <li key={module.number} className="min-w-0">
            <div className="flex items-center gap-3">
              <span className={`h-5 w-1 shrink-0 rounded-full ${weekBar[module.number] ?? "bg-pine"}`} aria-hidden />
              <p className="text-sm font-semibold text-on-pine">Week {dayNumber(module.number)}</p>
              <p className="serif min-w-0 truncate text-base text-on-pine">{module.title}</p>
            </div>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-on-pine-soft">{module.outcome}</p>
            <ol className="mt-3 grid grid-cols-5 gap-2 sm:max-w-md">
              {days.map((lesson) => (
                <li key={lesson.id}>
                  <DayNode lesson={lesson} current={lesson.id === continueId} previous={lessonBefore(lessons, lesson.id)} />
                </li>
              ))}
            </ol>
            {locked.length > 0 ? (
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-on-pine-soft" aria-hidden>
                {locked.map((lesson) => spineLockLine(lesson, lessonBefore(lessons, lesson.id))).join(" ")}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

function DayNode({
  lesson,
  current,
  previous,
}: {
  lesson: CatalogLesson;
  current: boolean;
  previous: CatalogLesson | null;
}) {
  const day = dayNumber(lesson.lesson);
  const face = nodeFace(lesson, current);
  const className = `flex size-11 items-center justify-center rounded-xl text-sm font-bold tabular-nums ${face}`;

  if (lesson.locked) {
    return (
      <span className={className} aria-label={lockedDayName(lesson, previous)}>
        {day}
      </span>
    );
  }

  const name = lesson.passed ? `Day ${day}, passed` : `Day ${day}`;
  return (
    <Link href={`/lessons/${lesson.id}`} className={`focus-ring-light ${className}`} aria-label={name} aria-current={current ? "true" : undefined}>
      {lesson.passed ? <CheckMark className="size-4" /> : day}
    </Link>
  );
}

function nodeFace(lesson: CatalogLesson, current: boolean): string {
  if (lesson.locked) return "bg-lock-wash text-lock";
  if (lesson.passed) {
    return current ? "bg-pine text-paper ring-2 ring-gold-bright" : "bg-pine text-paper";
  }
  if (current) return "bg-paper-raised text-pine ring-2 ring-pine";
  return "border border-white/30 bg-white/10 text-on-pine";
}
