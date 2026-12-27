"use client";

import { RehearsalDays } from "@/components/simulation/RehearsalDays";
import type { Step } from "@/content/types";
import { LessonRail } from "./LessonRail";

export function LessonPane({
  lessonId,
  title,
  steps,
  activeId,
  done,
  canOpen,
  onChoose,
}: {
  lessonId: string;
  title: string;
  steps: Step[];
  activeId: string | null;
  done: string[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
}) {
  return (
    <div>
      <RehearsalDays activeId={lessonId} compact />
      <div className="mt-4 border-t border-line pt-3">
        <LessonRail
          title={title}
          steps={steps}
          activeId={activeId}
          done={done}
          canOpen={canOpen}
          onChoose={onChoose}
          dock={false}
        />
      </div>
    </div>
  );
}
