"use client";

import Link from "next/link";
import { useEffect } from "react";
import { simulationPath } from "@/content/routes";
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
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Curriculum</p>
          <h1 className="serif mt-2 text-4xl leading-tight text-ink">Four weeks, twenty days of ship-ready work</h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            Each week ends with a coherent milestone. Days unlock in order—finish today&apos;s checks to open tomorrow. The client itself is in{" "}
            <Link href={simulationPath} className="font-semibold text-pine underline decoration-pine/30 underline-offset-4">
              the simulation
            </Link>
            .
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
