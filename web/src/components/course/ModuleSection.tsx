import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatusPill } from "@/components/ui/StatusPill";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { lessonBefore } from "./day-lock";
import { LessonRow } from "./LessonRow";
import { weekStandingLabel } from "./course-place";
import { moduleStanding, type ModuleStanding } from "./module-status";

export function ModuleSection({
  module,
  lessons,
  catalogLessons,
  continueId,
  started,
}: {
  module: CourseModule;
  lessons: CatalogLesson[];
  catalogLessons: CatalogLesson[];
  continueId: string | null;
  started: Set<string>;
}) {
  const passed = lessons.filter((lesson) => lesson.passed).length;
  const standing = moduleStanding(lessons, lessons.some((lesson) => lesson.id === continueId));
  const locked = standing === "ahead";

  return (
    <article
      id={`week-${module.number}`}
      className={`scroll-mt-[calc(var(--chrome)+0.75rem)] overflow-hidden rounded-2xl border bg-paper-raised shadow-quiet ${
        standing === "here" ? "border-pine/35" : standing === "done" ? "border-pine/25" : "border-line"
      }`}
      aria-labelledby={`week-${module.number}-title`}
    >
      <div className={`h-1.5 ${stripe(standing)}`} aria-hidden />
      <header className={`border-b border-line px-5 py-5 sm:px-6 ${locked ? "bg-paper-2/80" : "bg-paper-raised"}`}>
        <div className="flex flex-wrap items-start gap-4">
          <WeekMark number={module.number} standing={standing} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Week {module.number}</p>
            <h2 id={`week-${module.number}-title`} className="serif mt-1 text-2xl leading-tight sm:text-3xl">
              {module.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{module.outcome}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <p className="text-sm font-semibold text-pine tabular-nums">
              {passed} / {lessons.length}
            </p>
            <StatusPill tone={standingTone(standing)}>{weekStandingLabel(standing)}</StatusPill>
            {standing === "ahead" ? (
              <p className="max-w-48 text-right text-sm leading-snug text-lock">Opens when the previous week's checks pass</p>
            ) : null}
          </div>
        </div>
        <ProgressBar
          className="mt-4"
          value={passed}
          max={lessons.length}
          label={`${module.title}: ${passed} of ${lessons.length} days passed`}
        />
      </header>
      <ol className="divide-y divide-line px-3 py-1 sm:px-4">
        {lessons.map((lesson) => (
          <LessonRow
            key={lesson.id}
            lesson={lesson}
            previous={lessonBefore(catalogLessons, lesson.id)}
            current={lesson.id === continueId}
            started={started.has(lesson.id)}
          />
        ))}
      </ol>
    </article>
  );
}

function standingTone(standing: ModuleStanding): "pine" | "lock" | "quiet" {
  if (standing === "ahead") return "lock";
  if (standing === "open") return "quiet";
  return "pine";
}

function stripe(standing: ModuleStanding): string {
  if (standing === "here" || standing === "done") return "bg-pine";
  if (standing === "ahead") return "bg-line";
  return "bg-pine/45";
}

function WeekMark({ number, standing }: { number: number; standing: ModuleStanding }) {
  const ahead = standing === "ahead";
  const here = standing === "here";
  const done = standing === "done";
  return (
    <span
      className={`serif flex size-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${
        ahead ? "bg-lock-wash text-lock" : done ? "bg-pine text-on-pine" : "bg-pine-mist text-pine"
      } ${here ? "ring-2 ring-pine ring-offset-2 ring-offset-paper-raised" : ""}`}
    >
      {number}
      {ahead ? <span className="sr-only">, locked</span> : null}
      {done ? <span className="sr-only">, passed</span> : null}
    </span>
  );
}