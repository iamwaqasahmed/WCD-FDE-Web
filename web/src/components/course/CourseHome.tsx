"use client";

import { useEffect, useState } from "react";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { lastTouchedLesson, startedLessons } from "@/player/local-progress";
import { CourseHero } from "./CourseHero";
import { CourseHomeSkeleton } from "./CourseHomeSkeleton";
import { CourseResumePanel } from "./CourseResumePanel";
import { CourseTopBar } from "./CourseTopBar";
import { moduleStanding, type ModuleStanding } from "./module-status";
import { ModulePath } from "./ModulePath";
import { ModuleSection } from "./ModuleSection";

type Catalog = { modules: CourseModule[]; lessons: CatalogLesson[] };

export function CourseHome() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [resume, setResume] = useState<string | null>(null);
  const [started, setStarted] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/catalog")
      .then((response) => response.json())
      .then((data: Catalog) => setCatalog(data))
      .catch(() => setCatalog({ modules: [], lessons: [] }));
    setResume(lastTouchedLesson());
    setStarted(startedLessons());
  }, []);

  if (!catalog) return <CourseHomeSkeleton />;

  const passed = catalog.lessons.filter((lesson) => lesson.passed).length;
  const open = catalog.lessons.find((lesson) => !lesson.locked && !lesson.passed) ?? catalog.lessons[0];
  const continueId = catalog.lessons.some((lesson) => lesson.id === resume && !lesson.locked) ? resume : open?.id ?? null;
  const continueLesson = catalog.lessons.find((lesson) => lesson.id === continueId) ?? null;
  const progress: Record<number, { passed: number; total: number; standing: ModuleStanding }> = {};
  for (const module of catalog.modules) {
    const lessons = catalog.lessons.filter((lesson) => lesson.module === module.number);
    const passedCount = lessons.filter((lesson) => lesson.passed).length;
    progress[module.number] = {
      passed: passedCount,
      total: lessons.length,
      standing: moduleStanding(lessons, continueLesson?.module === module.number),
    };
  }
  const startedSet = new Set(started);

  return (
    <>
      <CourseTopBar passed={passed} total={catalog.lessons.length} />
      <section className="course-hero relative overflow-hidden text-paper">
        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,22rem)] lg:items-start lg:gap-10 lg:px-8 lg:py-14">
          <CourseHero />
          <div className="mt-10 lg:mt-2">
            <CourseResumePanel
              continueId={continueId}
              resume={resume}
              lesson={continueLesson}
              passed={passed}
              total={catalog.lessons.length}
            />
          </div>
          <div className="mt-10 lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-on-pine-soft uppercase">Program arc</p>
            <ModulePath modules={catalog.modules} progress={progress} />
          </div>
        </div>
      </section>

      <main id="curriculum" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-10 lg:px-8 lg:py-12">
        <header className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Curriculum</p>
          <h2 className="serif mt-2 text-3xl leading-tight text-ink">Four weeks, twenty days of ship-ready work</h2>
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