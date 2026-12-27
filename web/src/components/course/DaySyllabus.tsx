import Link from "next/link";
import { CheckMark, LockMark } from "@/components/ui/marks";
import type { CatalogLesson, StepOutline } from "@/content/types";
import { stepIsOpen } from "@/content/step-open";
import { completedSteps, currentStep } from "@/player/progress-store";
import { useProgress } from "@/player/use-progress";
import { kindLabel } from "@/player/shell/step-meta";

export function DaySyllabus({ lesson }: { lesson: CatalogLesson }) {
  useProgress();
  if (!lesson.steps.length) return null;
  const done = new Set(completedSteps(lesson.id));
  const here = currentStep(lesson.id);

  return (
    <ol aria-label={`Lessons in ${lesson.title}`} className="mx-2 mb-3 grid gap-0.5 sm:ml-16 sm:mr-4">
      {lesson.steps.map((step, index) => (
        <SyllabusRow
          key={step.id}
          lessonId={lesson.id}
          number={index + 1}
          step={step}
          open={!lesson.locked && stepIsOpen(lesson.steps, step.id, done, here, lesson.passed)}
          done={done.has(step.id) || (lesson.passed && step.kind !== "solution")}
          current={!lesson.passed && !lesson.locked && step.id === here}
          gated={!lesson.locked}
        />
      ))}
    </ol>
  );
}

function SyllabusRow({
  lessonId,
  number,
  step,
  open,
  done,
  current,
  gated,
}: {
  lessonId: string;
  number: number;
  step: StepOutline;
  open: boolean;
  done: boolean;
  current: boolean;
  gated: boolean;
}) {
  const label = String(number).padStart(2, "0");
  const face = current
    ? "bg-pine-mist font-semibold text-ink shadow-[inset_3px_0_0_var(--color-pine)]"
    : done
      ? "text-ink"
      : open
        ? "text-ink hover:bg-paper-2"
        : "text-ink-soft";
  const body = (
    <>
      <span className="pt-0.5 text-xs font-bold tabular-nums text-ink-soft">{label}</span>
      <span className={`pt-0.5 text-xs font-semibold ${open || done ? "text-gold" : "text-ink-soft"}`}>{kindLabel(step.kind)}</span>
      <span className="min-w-0 text-sm leading-snug">{step.title}</span>
      <Mark done={done} closed={gated && !open} current={current} />
    </>
  );
  const className = `grid min-h-11 grid-cols-[1.25rem_5.25rem_minmax(0,1fr)_auto] items-start gap-x-2 rounded-lg px-2 py-2 ${face}`;

  return (
    <li>
      {open ? (
        <Link
          href={`/lessons/${lessonId}?step=${encodeURIComponent(step.id)}`}
          aria-current={current ? "step" : undefined}
          className={`focus-ring ${className}`}
        >
          {body}
        </Link>
      ) : (
        <div className={className}>{body}</div>
      )}
    </li>
  );
}

function Mark({ done, closed, current }: { done: boolean; closed: boolean; current: boolean }) {
  if (current) return <span className="sr-only">In progress</span>;
  if (done) {
    return (
      <span className="pt-0.5 text-pine">
        <CheckMark className="size-3.5" />
        <span className="sr-only">Passed</span>
      </span>
    );
  }
  if (closed) {
    return (
      <span className="pt-0.5 text-lock">
        <LockMark className="size-3.5" />
        <span className="sr-only">Closed</span>
      </span>
    );
  }
  return <span className="size-3.5" aria-hidden />;
}
