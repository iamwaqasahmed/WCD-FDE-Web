import type { CatalogLesson, CourseModule } from "@/content/types";
import { lessonBefore } from "./day-lock";
import { LessonRow } from "./LessonRow";
import { weekStandingLabel } from "./course-place";
import { moduleStanding } from "./module-status";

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

  return (
    <section
      id={`week-${module.number}`}
      className="scroll-mt-[calc(var(--chrome)+0.75rem)]"
      aria-labelledby={`week-${module.number}-title`}
    >
      <header className="border-b border-line pb-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
          Week {module.number} · {passed} of {lessons.length} passed · {weekStandingLabel(standing)}
        </p>
        <h2 id={`week-${module.number}-title`} className="serif mt-1 text-2xl leading-tight text-ink">
          {module.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{module.outcome}</p>
        {standing === "ahead" ? (
          <p className="mt-2 text-sm text-lock">Opens when the previous week's checks pass</p>
        ) : null}
      </header>
      <ol className="divide-y divide-line">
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
    </section>
  );
}
