"use client";

import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { lessonBefore, opensWhen } from "@/components/course/day-lock";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { LessonPane } from "@/player/shell/LessonPane";
import type { CatalogLesson, LessonPayload, Step } from "@/content/types";

export function DayPlayerPane({
  lesson,
  activeId,
  done,
  canOpen,
  onChoose,
}: {
  lesson: LessonPayload;
  activeId: string | null;
  done: string[];
  canOpen: (step: Step) => boolean;
  onChoose: (step: Step) => void;
}) {
  const { catalog } = useCourseCatalog();
  return (
    <DayContents
      week={lesson.module}
      lessons={catalog?.lessons ?? []}
      activeId={lesson.id}
      title={lesson.title}
      steps={lesson.steps}
      stepId={activeId}
      done={done}
      canOpen={canOpen}
      onChoose={onChoose}
    />
  );
}

export function DayContents({
  week,
  lessons,
  activeId,
  title,
  steps,
  stepId,
  done,
  canOpen,
  onChoose,
}: {
  week: number;
  lessons: CatalogLesson[];
  activeId: string;
  title: string;
  steps: Step[];
  stepId: string | null;
  done: string[];
  canOpen: (step: Step) => boolean;
  onChoose: (step: Step) => void;
}) {
  const days = lessons.filter((lesson) => lesson.module === week);
  return (
    <div>
      {days.length ? (
        <PaneGroup label={`Week ${week}`}>
          {days.map((lesson) => {
            const previous = lessonBefore(lessons, lesson.id);
            return (
              <PaneItem
                key={lesson.id}
                href={lesson.locked ? undefined : `/lessons/${lesson.id}`}
                current={lesson.id === activeId}
                disabled={lesson.locked}
                mark={String(lesson.lesson).padStart(2, "0")}
                title={lesson.title}
                detail={lesson.locked ? opensWhen(lesson, previous) : undefined}
              />
            );
          })}
        </PaneGroup>
      ) : null}
      <div className="mt-4">
        <p className="px-2 text-[0.68rem] font-semibold tracking-[0.14em] text-gold uppercase">This morning</p>
        <div className="mt-1.5">
          <LessonPane
            title={title}
            steps={steps}
            activeId={stepId}
            done={done}
            canOpen={canOpen}
            onChoose={onChoose}
          />
        </div>
      </div>
    </div>
  );
}
