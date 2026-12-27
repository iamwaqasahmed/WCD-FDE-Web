"use client";

import type { Step } from "@/content/types";
import { LessonRail } from "./LessonRail";

export function LessonPane({
  title,
  steps,
  activeId,
  done,
  canOpen,
  onChoose,
}: {
  title: string;
  steps: Step[];
  activeId: string | null;
  done: string[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
}) {
  return (
    <LessonRail
      title={title}
      steps={steps}
      activeId={activeId}
      done={done}
      canOpen={canOpen}
      onChoose={onChoose}
      dock={false}
    />
  );
}
