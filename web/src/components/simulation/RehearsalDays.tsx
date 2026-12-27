"use client";

import Link from "next/link";
import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { LockMark } from "@/components/ui/marks";

export function RehearsalDays({ activeId, compact = false }: { activeId?: string; compact?: boolean }) {
  const { catalog, continueId } = useCourseCatalog();
  const lessons = catalog?.lessons ?? [];

  if (!catalog) {
    return <p className="px-2 text-sm text-ink-soft">Opening the twenty days…</p>;
  }

  if (compact) {
    return (
      <div className="grid gap-3">
        {catalog.modules.map((module) => (
          <div key={module.number}>
            <p className="px-1 text-[0.68rem] font-semibold tracking-[0.14em] text-gold uppercase">Week {module.number}</p>
            <div className="mt-1.5 grid grid-cols-5 gap-1">
              {lessons
                .filter((lesson) => lesson.module === module.number)
                .map((lesson) => (
                  <DayChip
                    key={lesson.id}
                    href={lesson.locked ? undefined : `/lessons/${lesson.id}`}
                    label={String(lesson.lesson).padStart(2, "0")}
                    title={lesson.title}
                    current={lesson.id === activeId || (!activeId && lesson.id === continueId)}
                    locked={lesson.locked}
                    passed={lesson.passed}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {catalog.modules.map((module) => (
        <PaneGroup key={module.number} label={`Week ${module.number}`}>
          {lessons
            .filter((lesson) => lesson.module === module.number)
            .map((lesson) => (
              <PaneItem
                key={lesson.id}
                href={lesson.locked ? undefined : `/lessons/${lesson.id}`}
                current={lesson.id === activeId || (!activeId && lesson.id === continueId)}
                disabled={lesson.locked}
                mark={lesson.locked ? <LockMark className="size-3.5" /> : String(lesson.lesson).padStart(2, "0")}
                title={lesson.title}
                detail={lesson.passed ? "Passed" : lesson.locked ? "Locked" : undefined}
              />
            ))}
        </PaneGroup>
      ))}
    </div>
  );
}

function DayChip({
  href,
  label,
  title,
  current,
  locked,
  passed,
}: {
  href?: string;
  label: string;
  title: string;
  current: boolean;
  locked: boolean;
  passed: boolean;
}) {
  const face = current
    ? "bg-pine text-on-pine"
    : locked
      ? "bg-lock-wash text-lock"
      : passed
        ? "bg-pine-mist text-pine"
        : "bg-paper-2 text-ink hover:bg-pine-mist";
  const className = `focus-ring flex min-h-9 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${face}`;
  if (!href) {
    return (
      <span className={className} title={`${title}, locked`}>
        {label}
        <span className="sr-only">, locked</span>
      </span>
    );
  }
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className={className} title={title}>
      {label}
    </Link>
  );
}
