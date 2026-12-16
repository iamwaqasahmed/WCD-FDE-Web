"use client";

import type { ReactNode } from "react";
import type { Step } from "@/content/types";
import { useReference } from "../reference/context";
import { useCover } from "../reference/use-cover";
import { StepRail } from "./StepRail";

export function DesktopRail({
  steps,
  activeId,
  done,
  canOpen,
  onChoose,
}: {
  steps: Step[];
  activeId: string | null;
  done: string[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
}) {
  const { model } = useReference();
  const cover = useCover();
  const slim = model.open && !cover;

  return (
    <aside className={`course-menu step-scroll hidden min-h-0 overflow-y-auto lg:block ${slim ? "px-1.5 py-3" : "px-3 py-4"}`}>
      <StepRail steps={steps} activeId={activeId} done={done} canOpen={canOpen} onChoose={onChoose} compact={slim} />
    </aside>
  );
}
