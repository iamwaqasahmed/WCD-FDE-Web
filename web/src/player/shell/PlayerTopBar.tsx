import Link from "next/link";
import { modules } from "@/content/course";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { LessonPayload } from "@/content/types";

export function PlayerTopBar({
  lesson,
  stepNumber,
  stepCount,
  onOpenSteps,
}: {
  lesson: LessonPayload;
  stepNumber: number;
  stepCount: number;
  onOpenSteps: () => void;
}) {
  const moduleTitle = modules.find((item) => item.number === lesson.module)?.title;
  const label = `Step ${stepNumber} of ${stepCount}`;
  return (
    <header className="player-chrome z-30 shrink-0">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 lg:px-5">
        <Link href="/" className="focus-ring-light serif shrink-0 rounded-lg text-lg leading-none text-on-pine">
          Al-Waha
        </Link>
        <div className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
        <nav className="min-w-0 flex-1 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-on-pine-soft">
            <li>
              <Link href="/#curriculum" className="focus-ring-light rounded font-medium text-on-pine hover:text-white">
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
          {moduleTitle ? <p className="mt-0.5 truncate text-xs text-on-pine-quiet">{moduleTitle}</p> : null}
        </nav>
        <p className="shrink-0 rounded-full bg-gold-bright/15 px-3 py-1 text-xs font-semibold text-gold-bright ring-1 ring-gold-bright/45 tabular-nums">
          {stepNumber} / {stepCount}
        </p>
        <Button type="button" variant="inverse" className="lg:hidden" onClick={onOpenSteps}>
          Steps
        </Button>
      </div>
      <ProgressBar value={stepNumber} max={stepCount} label={label} rounded={false} tone="chrome" compact />
    </header>
  );
}