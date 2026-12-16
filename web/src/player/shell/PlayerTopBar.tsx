import Link from "next/link";
import { modules } from "@/content/course";
import { coursePath } from "@/content/routes";
import { Button } from "@/components/ui/Button";
import { StepSegments } from "@/components/ui/StepSegments";
import type { LessonPayload } from "@/content/types";

export function PlayerTopBar({
  lesson,
  stepNumber,
  stepCount,
  activeId,
  done,
  onOpenSteps,
}: {
  lesson: LessonPayload;
  stepNumber: number;
  stepCount: number;
  activeId: string | null;
  done: string[];
  onOpenSteps: () => void;
}) {
  const moduleTitle = modules.find((item) => item.number === lesson.module)?.title;
  return (
    <header className="player-chrome z-30 shrink-0">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 lg:px-5">
        <Link href={coursePath} className="focus-ring-light serif shrink-0 rounded-lg text-lg leading-none text-on-pine">
          Al-Waha
        </Link>
        <div className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
        <nav className="min-w-0 flex-1 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-on-pine-soft">
            <li>
              <Link href={`${coursePath}#week-${lesson.module}`} className="focus-ring-light rounded font-medium text-on-pine hover:text-white">
                Week {lesson.module}
              </Link>
            </li>
            <li aria-hidden className="text-on-pine-quiet">
              /
            </li>
            <li className="font-semibold text-on-pine">
              Day {lesson.lesson}
              <span className="hidden font-normal text-on-pine-soft md:inline"> · {lesson.title}</span>
            </li>
          </ol>
          {moduleTitle ? <p className="mt-0.5 truncate text-sm text-on-pine-soft">{moduleTitle}</p> : null}
        </nav>
        <p className="shrink-0 rounded-full bg-gold-bright/15 px-3 py-1 text-sm font-semibold text-gold-bright ring-1 ring-gold-bright/45 tabular-nums">
          Step {stepNumber} of {stepCount}
        </p>
        <Button type="button" variant="inverse" className="lg:hidden" onClick={onOpenSteps}>
          Steps
        </Button>
      </div>
      <StepSegments steps={lesson.steps} activeId={activeId} done={done} />
    </header>
  );
}