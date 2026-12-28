"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DayPlayerPane } from "@/components/simulation/DayContents";
import { RehearsalFrame } from "@/components/simulation/RehearsalFrame";
import { RuntimeNotice } from "@/components/simulation/RuntimeNotice";
import { DayTopics } from "@/components/topics/DayTopics";
import { stepIsOpen } from "@/content/step-open";
import type { LessonPayload, Step } from "@/content/types";
import { useRuntime } from "@/lib/use-runtime";
import { completedSteps, currentStep, focusStep, loadProgress, markStep } from "./progress-store";
import { ReferenceProvider } from "./reference/context";
import { ReferenceSlot } from "./reference/ReferencePane";
import { HoldingPage } from "./shell/HoldingPage";
import { courseDay } from "./shell/place";
import { ForwardProvider, PlayerActionProvider, PlayerActions } from "./shell/PlayerActions";
import { PlayerSkeleton } from "./shell/PlayerSkeleton";
import { StepBody } from "./shell/StepBody";
import { isWideStep, kindLabel } from "./shell/step-meta";

export function LessonPlayer({ lessonId }: { lessonId: string }) {
  const [lesson, setLesson] = useState<LessonPayload | null>(null);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const stageRef = useRef<HTMLElement>(null);
  const runtime = useRuntime();
  const checksAvailable = runtime?.checksAvailable ?? false;

  const load = useCallback((requested: string | null) => {
    return Promise.all([
      fetch(`/api/lessons/${lessonId}`).then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "Could not open this day.");
        return body as LessonPayload;
      }),
      loadProgress(),
    ]).then(([payload]) => {
        setLesson(payload);
        const finished = new Set(completedSteps(payload.id));
        setDone([...finished]);
        const saved = currentStep(payload.id);
        const firstOpen = payload.steps.find((step) => !finished.has(step.id)) ?? payload.steps[0];
        const resumeId = saved && payload.steps.some((step) => step.id === saved) ? saved : (firstOpen?.id ?? null);
        const chosen = requested && stepIsOpen(payload.steps, requested, finished, resumeId, payload.passed) ? requested : resumeId;
        setActiveId(chosen);
        if (chosen && requested && chosen === requested) void focusStep(payload.id, chosen);
      });
  }, [lessonId]);

  useEffect(() => {
    let alive = true;
    setError("");
    const requested = new URLSearchParams(window.location.search).get("step");
    load(requested).catch((reason: Error) => {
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
        body={
          runtime && !runtime.checksAvailable
            ? "This host cannot run the checks that unlock the next day. The rehearsal can be finished only on a local install with Python 3.12. Topics and Story stay open."
            : "This day stays closed until the previous day's checks pass. Each morning uses the last morning's work. Continue the open day, or read How it works."
        }
        tone="gate"
      />
    );
  }

  const active = lesson.steps.find((step) => step.id === activeId) ?? lesson.steps[0];

  const finished = new Set(done);

  function canOpen(step: Step): boolean {
    if (!lesson) return false;
    return stepIsOpen(lesson.steps, step.id, finished, active?.id ?? null, lesson.passed);
  }

  function choose(step: Step) {
    setActiveId(step.id);
    void focusStep(lessonId, step.id);
  }

  function complete(step: Step) {
    const index = lesson?.steps.findIndex((item) => item.id === step.id) ?? -1;
    const next = lesson?.steps[index + 1]?.id ?? null;
    void markStep(lessonId, step.id, next).then(() => setDone(completedSteps(lessonId)));
    setDone([...new Set([...completedSteps(lessonId), step.id])]);
    if (next) setActiveId(next);
  }

  const index = lesson.steps.findIndex((step) => step.id === active?.id);
  const previous = index > 0 ? lesson.steps[index - 1] : null;
  const next = index >= 0 ? lesson.steps[index + 1] : null;
  const forward = next ? `Next: ${kindLabel(next.kind)}` : "Continue";
  const kind = active?.kind ?? "read";

  function goBack() {
    if (!previous || !canOpen(previous)) return;
    choose(previous);
  }

  return (
    <ReferenceProvider lessonId={lessonId} stepId={active?.id ?? null} onContinue={() => { if (active) complete(active); }}>
      <div className="player-shell h-dvh overflow-hidden">
        <RehearsalFrame
          place="day"
          week={lesson.module}
          activeId={lesson.id}
          fill
          paneLabel="Contents"
          paneRailLabel="Day"
          pane={
            <DayPlayerPane
              lesson={lesson}
              activeId={active?.id ?? null}
              done={done}
              canOpen={canOpen}
              onChoose={choose}
            />
          }
        >
          <PlayerActionProvider>
            <ForwardProvider label={forward}>
              <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <ReferenceSlot outlined={false} wide={isWideStep(kind)}>
                  <div className="@container flex min-h-0 min-w-0 flex-1 flex-col">
                    <main
                      ref={stageRef}
                      className="player-stage min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10"
                    >
                      {runtime && !runtime.checksAvailable ? (
                        <div className="mb-5">
                          <RuntimeNotice />
                        </div>
                      ) : null}
                      <p className="mb-4 text-sm font-semibold text-ink">
                        Week {lesson.module}
                        <span className="font-normal text-ink-soft"> · </span>
                        Day {courseDay(lesson.module, lesson.lesson)}
                        <span className="font-normal text-ink-soft"> · </span>
                        {lesson.title}
                        {active ? (
                          <>
                            <span className="font-normal text-ink-soft"> · </span>
                            Step {index + 1} of {lesson.steps.length}
                          </>
                        ) : null}
                      </p>
                      {active ? (
                        <div key={active.id} className="w-full">
                          <StepBody
                            lesson={lesson}
                            step={active}
                            checksAvailable={checksAvailable}
                            onContinue={() => complete(active)}
                            onPassed={() => {
                              complete(active);
                              load(null).catch(() => undefined);
                            }}
                            onOpenWork={() => {
                              const work = lesson.steps.find((item) => item.kind === "work");
                              if (work) choose(work);
                            }}
                          />
                        </div>
                      ) : null}
                      <DayTopics lessonId={lesson.id} />
                    </main>
                    <PlayerActions onBack={goBack} backDisabled={!previous || !canOpen(previous)} />
                  </div>
                </ReferenceSlot>
              </div>
            </ForwardProvider>
          </PlayerActionProvider>
        </RehearsalFrame>
      </div>
    </ReferenceProvider>
  );
}
