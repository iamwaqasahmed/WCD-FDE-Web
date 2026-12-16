"use client";

import { useEffect } from "react";
import { CourseHomeSkeleton } from "./CourseHomeSkeleton";
import { CourseTopBar } from "./CourseTopBar";
import { ModuleSection } from "./ModuleSection";
import { useCourseCatalog } from "./use-catalog";

export function CourseHome() {
  const { catalog, resume, started, passed, continueId, continueLesson } = useCourseCatalog();

  useEffect(() => {
    if (!catalog) return;
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, [catalog]);

  if (!catalog) return <CourseHomeSkeleton />;

  const startedSet = new Set(started);

  return (
    <>
      <CourseTopBar
        modules={catalog.modules}
        lessons={catalog.lessons}
        continueId={continueId}
        continueLesson={continueLesson}
        resume={resume}
        passed={passed}
        total={catalog.lessons.length}
      />
      <main id="curriculum" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-10 lg:px-8 lg:py-12">
        <header className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Curriculum</p>
          <h1 className="serif mt-2 text-3xl leading-tight text-ink">Four weeks, twenty days of ship-ready work</h1>
          <p className="mt-2 text-ink-soft">
            Each week ends with a coherent milestone. Days unlock in order—finish today&apos;s checks to open tomorrow.
          </p>
        </header>
        {catalog.modules.length === 0 ? (
          <p className="text-ink-soft">The course did not open.</p>
        ) : (
          <div className="stagger grid gap-6">
            {catalog.modules.map((module) => (
              <ModuleSection
                key={module.number}
                module={module}
                lessons={catalog.lessons.filter((lesson) => lesson.module === module.number)}
                catalogLessons={catalog.lessons}
                continueId={continueId}
                started={startedSet}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
