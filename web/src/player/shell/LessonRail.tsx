"use client";

import type { Step } from "@/content/types";
import { StepRail } from "./StepRail";

export function LessonRail({
  title,
  steps,
  activeId,
  done,
  canOpen,
  onChoose,
  dock = true,
}: {
  title: string;
  steps: Step[];
  activeId: string | null;
  done: string[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
  dock?: boolean;
}) {
  return (
    <nav
      className={dock ? "course-menu hidden min-h-0 flex-col overflow-y-auto px-3 py-4 lg:flex" : "flex min-h-0 flex-col"}
      aria-label="This morning"
    >
      {dock ? (
        <>
          <p className="mb-1 px-2 text-xs font-semibold tracking-[0.16em] text-pine uppercase">Lessons</p>
          <p className="mb-3 px-2 text-sm font-semibold text-ink">{title}</p>
        </>
      ) : (
        <p className="mb-2 px-2 text-sm font-semibold text-ink">{title}</p>
      )}
      <StepRail
        steps={steps}
        activeId={activeId}
        done={done}
        canOpen={canOpen}
        onChoose={onChoose}
        heading={false}
      />
    </nav>
  );
}
