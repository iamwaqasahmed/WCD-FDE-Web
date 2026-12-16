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
  const day = lesson?.lesson ?? 1;
  const action = resume ? `Continue Day ${day}` : "Begin Day 1";
  const detail = lesson
    ? `Week ${lesson.module} · ${lesson.summary}`
    : "Twenty days of building Al-Waha’s patient access assistant.";

  return (
    <div className="course-glass rise rounded-2xl p-6 sm:p-7">
      <p className="text-sm font-semibold tracking-[0.12em] text-gold-bright uppercase">Day {day} of {total}</p>
      <p className="serif mt-2 text-2xl leading-tight text-on-pine">{lesson?.title ?? "Al-Waha"}</p>
      <p className="mt-2 text-sm leading-relaxed text-on-pine-body">{detail}</p>
      <div className="mt-4 flex items-center gap-3">
        <ProgressRing value={passed} max={total} label={`${passed} of ${total} days passed`} size="sm" tone="light" />
        <p className="text-sm font-semibold text-on-pine">
          {passed}
          <span className="font-medium text-on-pine-soft"> / {total} days passed</span>
        </p>
      </div>
      {continueId ? (
        <ButtonLink href={`/lessons/${continueId}`} variant="light" className="mt-5">
          {action}
        </ButtonLink>
      ) : null}
    </div>
  );
}
