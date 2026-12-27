"use client";

import { SiteMenu } from "@/components/course/SiteMenu";
import { Button, ButtonLink } from "@/components/ui/Button";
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
  const day = courseDay(lesson.module, lesson.lesson);
  return (
    <div className="z-30 shrink-0">
      <SiteMenu current="simulation" />
      <div className="flex h-11 items-center gap-2 border-b border-line bg-paper-raised px-4 lg:gap-3 lg:px-5">
        <p className="min-w-0 truncate text-sm font-semibold text-ink">
          Week {lesson.module}
          <span className="font-normal text-ink-soft"> · </span>
          Day {day}
          <span className="font-normal text-ink-soft"> · </span>
          {lesson.title}
        </p>
        <StepMenu steps={steps} activeId={activeId} canOpen={canOpen} onChoose={onChoose} />
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <ButtonLink href={`/lectures/${lesson.id}?mode=core`} variant="quiet">
            Story
          </ButtonLink>
          <ButtonLink href="/topics" variant="quiet">
            Topics
          </ButtonLink>
          <TypeSize typeSize={typeSize} />
          <Button type="button" variant="quiet" className="lg:hidden" onClick={onOpenOutline}>
            Outline
          </Button>
          <Button type="button" variant="quiet" className="hidden lg:inline-flex" onClick={onToggleOutline}>
            {outlined ? "Hide outline" : "Show outline"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function TypeSize({ typeSize }: { typeSize: ReturnType<typeof useTypeSize> }) {
  return (
    <div className="hidden items-center sm:flex" role="group" aria-label="Reading size">
      <button
        type="button"
        className="focus-ring min-h-9 rounded-full px-2 text-sm text-ink disabled:opacity-40"
        disabled={typeSize.step === 0}
        onClick={typeSize.smaller}
      >
        A<span className="text-xs">−</span>
        <span className="sr-only">Smaller reading text</span>
      </button>
      <button
        type="button"
        className="focus-ring min-h-9 rounded-full px-2 text-base text-ink disabled:opacity-40"
        disabled={typeSize.step === 2}
        onClick={typeSize.larger}
      >
        A<span className="text-xs">+</span>
        <span className="sr-only">Larger reading text</span>
      </button>
    </div>
  );
}
