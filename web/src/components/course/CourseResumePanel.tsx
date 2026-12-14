import { ButtonLink } from "@/components/ui/Button";
import { ProgressRing } from "@/components/ui/ProgressRing";
import type { CatalogLesson } from "@/content/types";

export function CourseResumePanel({
  continueId,
  resume,
  lesson,
  passed,
  total,
}: {
  continueId: string | null;
  resume: string | null;
  lesson: CatalogLesson | null;
  passed: number;
  total: number;
}) {
  const action = resume ? "Continue learning" : "Begin the course";
  const sub =
    lesson && continueId
      ? `Week ${lesson.module} · Day ${lesson.lesson} — ${lesson.title}`
      : "Twenty days of building Al-Waha’s patient access assistant.";

  return (
    <div className="course-glass rise rounded-2xl p-6 sm:p-7">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <ProgressRing value={passed} max={total} label={`${passed} of ${total} days passed`} size="lg" tone="light" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-[0.12em] text-gold-bright uppercase">Your progress</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-on-pine">
            {passed}
            <span className="text-lg font-medium text-on-pine-soft"> / {total} days passed</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-on-pine-body">{sub}</p>
          {continueId ? (
            <ButtonLink href={`/lessons/${continueId}`} variant="light" className="mt-5">
              {action}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}