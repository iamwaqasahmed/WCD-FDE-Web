"use client";

import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { opensWhen, lessonBefore } from "@/components/course/day-lock";
import type { CatalogLesson, CourseModule } from "@/content/types";

export function RehearsalPane({
  modules,
  lessons,
  activeId,
  explain = false,
}: {
  modules: CourseModule[];
  lessons: CatalogLesson[];
  activeId?: string;
  explain?: boolean;
}) {
  return (
    <div>
      <PaneGroup label="Rehearsal">
        <PaneItem href="/simulation" current={!activeId && !explain} title="Twenty mornings" />
        <PaneItem href="/simulation/explain" current={explain} title="How it works" detail="The client, the world, and the days" />
      </PaneGroup>
      {modules.map((module) => (
        <PaneGroup key={module.number} label={`Week ${module.number} · ${module.title}`}>
          {lessons
            .filter((lesson) => lesson.module === module.number)
            .map((lesson) => {
              const previous = lessonBefore(lessons, lesson.id);
              return (
                <PaneItem
                  key={lesson.id}
                  href={lesson.locked ? undefined : `/lessons/${lesson.id}`}
                  current={lesson.id === activeId}
                  disabled={lesson.locked}
                  mark={String(lesson.lesson).padStart(2, "0")}
                  title={lesson.title}
                  detail={lesson.locked ? opensWhen(lesson, previous) : lesson.passed ? "Passed" : lesson.summary}
                />
              );
            })}
        </PaneGroup>
      ))}
    </div>
  );
}
