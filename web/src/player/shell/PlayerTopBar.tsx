"use client";

import Link from "next/link";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { Button } from "@/components/ui/Button";
import { coursePath } from "@/content/routes";
import type { LessonPayload, Step } from "@/content/types";
import { courseDay } from "./place";
import { StepMenu } from "./StepMenu";
import type { useTypeSize } from "./use-type-size";

export function PlayerTopBar({
  lesson,
  activeId,
  steps,
  canOpen,
  onChoose,
  outlined,
  onToggleOutline,
  onOpenOutline,
  typeSize,
}: {
  lesson: LessonPayload;
  activeId: string | null;
  steps: Step[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
  outlined: boolean;
  onToggleOutline: () => void;
  onOpenOutline: () => void;
  typeSize: ReturnType<typeof useTypeSize>;
}) {
  const { catalog } = useCourseCatalog();
  const lessons = catalog?.lessons ?? [];
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const day = index >= 0 ? index + 1 : courseDay(lesson.module, lesson.lesson);
  const total = lessons.length || 20;
  return (
    <header className="player-chrome z-30 shrink-0">
      <div className="flex h-[var(--course-bar)] items-center gap-2 px-4 lg:gap-3 lg:px-5">
        <Link href={coursePath} className="focus-ring-light serif shrink-0 rounded-lg text-lg leading-none text-on-pine">
          Al-Waha
        </Link>
        <div className="flex min-w-0 flex-1 items-center gap-2 text-sm text-on-pine">
          <p className="truncate font-semibold">
            Week {lesson.module}
            <span className="font-normal text-on-pine-quiet"> · </span>
            Day {day} of {total}
          </p>
          <span className="text-on-pine-quiet" aria-hidden>
            ·
          </span>
          <StepMenu steps={steps} activeId={activeId} canOpen={canOpen} onChoose={onChoose} />
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <TypeSize typeSize={typeSize} />
          <Button type="button" variant="inverse" className="lg:hidden" onClick={onOpenOutline}>
            Outline
          </Button>
          <Button type="button" variant="inverse" className="hidden lg:inline-flex" onClick={onToggleOutline}>
            {outlined ? "Hide outline" : "Show outline"}
          </Button>
        </div>
      </div>
    </header>
  );
}

function TypeSize({ typeSize }: { typeSize: ReturnType<typeof useTypeSize> }) {
  return (
    <div className="hidden items-center sm:flex" role="group" aria-label="Reading size">
      <button
        type="button"
        className="focus-ring-light min-h-9 rounded-full px-2 text-sm text-on-pine disabled:opacity-40"
        disabled={typeSize.step === 0}
        onClick={typeSize.smaller}
      >
        A<span className="text-xs">−</span>
        <span className="sr-only">Smaller reading text</span>
      </button>
      <button
        type="button"
        className="focus-ring-light min-h-9 rounded-full px-2 text-base text-on-pine disabled:opacity-40"
        disabled={typeSize.step === 2}
        onClick={typeSize.larger}
      >
        A<span className="text-xs">+</span>
        <span className="sr-only">Larger reading text</span>
      </button>
    </div>
  );
}
