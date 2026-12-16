"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LessonPayload, Step } from "@/content/types";
import { completedSteps, currentStep, focusStep, markStep } from "./local-progress";
import { ReferenceProvider } from "./reference/context";
import { ReferenceSlot } from "./reference/ReferencePane";
import { HoldingPage } from "./shell/HoldingPage";
import { PlayerActionProvider, PlayerActions } from "./shell/PlayerActions";
import { PlayerSkeleton } from "./shell/PlayerSkeleton";
import { PlayerTopBar } from "./shell/PlayerTopBar";
import { StepBody } from "./shell/StepBody";
import { DesktopRail } from "./shell/DesktopRail";
import { StepRail } from "./shell/StepRail";
import { StepsSheet } from "./shell/StepsSheet";

export function LessonPlayer({ lessonId }: { lessonId: string }) {
  const [lesson, setLesson] = useState<LessonPayload | null>(null);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [sheet, setSheet] = useState(false);
  const stageRef = useRef<HTMLElement>(null);

  const load = useCallback(() => {
    return fetch(`/api/lessons/${lessonId}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "Could not open this day.");
        return body as LessonPayload;
      })
      .then((payload) => {
        setLesson(payload);
        const finished = completedSteps(payload.id);
        setDone(finished);
        const saved = currentStep(payload.id);
        const firstOpen = payload.steps.find((step) => !finished.includes(step.id)) ?? payload.steps[0];
        setActiveId(saved && payload.steps.some((step) => step.id === saved) ? saved : firstOpen?.id ?? null);
      });
  }, [lessonId]);

  useEffect(() => {
    let alive = true;
    setError("");
    load().catch((reason: Error) => {
      if (alive) setError(reason.message);
    });
    return () => {
      alive = false;
    };
  }, [load]);

  useEffect(() => {
    if (!activeId) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    stageRef.current?.scrollTo({ top: 0, behavior });
    stageRef.current?.querySelector<HTMLElement>('[aria-current="step"]')?.scrollIntoView({ block: "nearest", behavior: "auto" });
    document.getElementById("step-heading")?.focus({ preventScroll: true });
  }, [activeId]);

  if (error) {
    return <HoldingPage title="This day did not open" body={error} tone="clay" />;
  }
  if (!lesson) return <PlayerSkeleton />;
  if (lesson.locked) {
    return (
      <HoldingPage
        eyebrow={lesson.release}
        title={lesson.title}
        body="This day stays closed until the previous day's checks pass. Each day builds on the last, and it opens as soon as that work is done."
        tone="gate"
      />
    );
  }

  const active = lesson.steps.find((step) => step.id === activeId) ?? lesson.steps[0];
  const stepNumber = Math.max(1, lesson.steps.findIndex((step) => step.id === active?.id) + 1);

  function canOpen(step: Step, index: number): boolean {
    if (done.includes(step.id)) return true;
    if (step.id === active?.id) return true;
    const previous = lesson?.steps[index - 1];
    return !previous || done.includes(previous.id);
  }

  function choose(step: Step) {
    setActiveId(step.id);
    focusStep(lessonId, step.id);
    setSheet(false);
  }

  function complete(step: Step) {
    const index = lesson?.steps.findIndex((item) => item.id === step.id) ?? -1;
    const next = lesson?.steps[index + 1]?.id ?? null;
    markStep(lessonId, step.id, next);
    setDone(completedSteps(lessonId));
    if (next) setActiveId(next);
  }

  const rail = <StepRail steps={lesson.steps} activeId={active?.id ?? null} done={done} canOpen={canOpen} onChoose={choose} />;
  const index = lesson.steps.findIndex((step) => step.id === active?.id);
  const previous = index > 0 ? lesson.steps[index - 1] : null;

  function goBack() {
    if (!previous || !canOpen(previous, index - 1)) return;
    choose(previous);
  }

  return (
    <ReferenceProvider lessonId={lessonId} stepId={active?.id ?? null} onContinue={() => { if (active) complete(active); }}>
      <div className="player-shell flex h-dvh flex-col overflow-hidden bg-paper">
        <PlayerTopBar
          lesson={lesson}
          stepNumber={stepNumber}
          stepCount={lesson.steps.length}
          activeId={active?.id ?? null}
          done={done}
          onOpenSteps={() => setSheet(true)}
        />
        <PlayerActionProvider>
          <ReferenceSlot>
            <DesktopRail
              steps={lesson.steps}
              activeId={active?.id ?? null}
              done={done}
              canOpen={canOpen}
              onChoose={choose}
            />
            <div className="flex min-h-0 min-w-0 flex-col">
              <main ref={stageRef} className="player-stage min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-6 py-8 lg:px-10 lg:py-10">
                {active ? (
                  <div key={active.id} className="step-enter w-full">
                    <StepBody
                      lesson={lesson}
                      step={active}
                      onContinue={() => complete(active)}
                      onPassed={() => {
                        complete(active);
                        load().catch(() => undefined);
                      }}
                      onOpenWork={() => {
                        const work = lesson.steps.find((item) => item.kind === "work");
                        if (work) choose(work);
                      }}
                    />
                  </div>
                ) : null}
              </main>
              <PlayerActions onBack={goBack} backDisabled={!previous || !canOpen(previous, index - 1)} />
            </div>
          </ReferenceSlot>
        </PlayerActionProvider>
      </div>
      {sheet ? <StepsSheet onClose={() => setSheet(false)}>{rail}</StepsSheet> : null}
    </ReferenceProvider>
  );
}
