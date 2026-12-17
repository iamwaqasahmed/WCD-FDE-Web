"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lessonBefore, opensWhen } from "@/components/course/day-lock";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { placeWeeks, weekStandingLabel } from "@/components/course/course-place";
import { CheckMark, LockMark } from "@/components/ui/marks";
import { StatusPill } from "@/components/ui/StatusPill";
import type { CatalogLesson } from "@/content/types";

export function WeekRail({ lessonId, dock = true }: { lessonId: string; dock?: boolean }) {
  const { catalog, continueId } = useCourseCatalog();
  const lessons = catalog?.lessons ?? [];
  const modules = catalog?.modules ?? [];
  const moduleNumber = lessons.find((lesson) => lesson.id === lessonId)?.module ?? null;
  const [openWeek, setOpenWeek] = useState<number | null>(null);

  useEffect(() => {
    if (moduleNumber != null) setOpenWeek(moduleNumber);
  }, [moduleNumber]);

  const weeks = placeWeeks(modules, lessons, continueId);

  return (
    <nav
      className={dock ? "course-menu hidden min-h-0 flex-col overflow-y-auto px-3 py-4 lg:flex" : "flex min-h-0 flex-col"}
      aria-label="Course"
    >
      <p className="mb-3 px-2 text-xs font-semibold tracking-[0.16em] text-pine uppercase">The course</p>
      <ol className="grid gap-1">
        {weeks.map((week) => {
          const days = lessons.filter((lesson) => lesson.module === week.module.number);
          const open = openWeek === week.module.number;
          const passed = days.filter((lesson) => lesson.passed).length;
          return (
            <li key={week.module.number}>
              <button
                type="button"
                className="focus-ring flex min-h-9 w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-paper-2"
                aria-expanded={open}
                onClick={() => setOpenWeek(open ? null : week.module.number)}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">Week {week.module.number}</span>
                  <span className="block truncate text-xs text-ink-soft">{week.module.title}</span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-pine tabular-nums">
                  {passed} of {days.length}
                </span>
              </button>
              {open ? (
                <ol className="mt-1 mb-2 grid gap-0.5 pl-1">
                  {days.map((lesson) => (
                    <li key={lesson.id}>
                      <DayLink lesson={lesson} lessons={lessons} current={lesson.id === lessonId} />
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="px-2 pb-2 text-xs text-ink-soft">{weekStandingLabel(week.standing)}</p>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function DayLink({
  lesson,
  lessons,
  current,
}: {
  lesson: CatalogLesson;
  lessons: CatalogLesson[];
  current: boolean;
}) {
  const label = `Day ${lesson.lesson} · ${lesson.title}`;
  if (lesson.locked) {
    return (
      <p className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm text-lock">
        <LockMark className="mt-0.5 size-3.5 shrink-0" />
        <span>
          <span className="font-semibold">{label}</span>
          <span className="mt-0.5 block text-xs leading-snug">{opensWhen(lesson, lessonBefore(lessons, lesson.id))}</span>
        </span>
      </p>
    );
  }

  const className = `focus-ring flex min-h-9 items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${
    current ? "bg-pine text-on-pine" : "text-ink hover:bg-paper-2"
  }`;
  const mark = lesson.passed ? <CheckMark className="size-3.5 shrink-0" /> : <DayIndex lesson={lesson} current={current} />;
  const body = (
    <>
      {mark}
      <span className="min-w-0 truncate font-medium">{label}</span>
    </>
  );

  if (current) {
    return (
      <span className={className} aria-current="page">
        {body}
      </span>
    );
  }

  return (
    <Link href={`/lessons/${lesson.id}`} className={className}>
      {body}
    </Link>
  );
}

function DayIndex({ lesson, current }: { lesson: CatalogLesson; current: boolean }) {
  return (
    <span
      className={`flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums ${
        current ? "bg-gold-bright text-pine-deep" : "bg-paper-2 text-ink"
      }`}
    >
      {lesson.lesson}
    </span>
  );
}
