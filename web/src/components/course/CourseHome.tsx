"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CourseHomeSkeleton } from "./CourseHomeSkeleton";
import { ModuleSection } from "./ModuleSection";
import { SiteMenu } from "./SiteMenu";
import { useCourseCatalog } from "./use-catalog";

export function CourseHome({ embedded = false }: { embedded?: boolean }) {
  const { catalog, started, continueId } = useCourseCatalog();

  useEffect(() => {
    if (!catalog) return;
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, [catalog]);

  if (!catalog) return <CourseHomeSkeleton embedded={embedded} />;

  const startedSet = new Set(started);

  return (
    <>
      {embedded ? null : <SiteMenu current="simulation" />}
      <main id="curriculum" className="read-page scroll-mt-20 pb-12">
        {embedded ? (
          <p className="mb-8 text-xs font-semibold tracking-[0.14em] text-gold uppercase">The twenty mornings</p>
        ) : (
          <header className="mb-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Twenty mornings</p>
            <h2 className="serif mt-2 text-3xl leading-tight text-ink">Do the engagement, one day at a time</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">
              Days unlock in order. Finish today&apos;s checks to open tomorrow. Each morning already contains its own
              lesson. The matching sitting in{" "}
              <Link href="/story" className="font-semibold text-pine underline decoration-pine/30 underline-offset-4">
                the story
              </Link>{" "}
              is optional judgment. Topics are optional lookup.
            </p>
          </header>
        )}
        {catalog.modules.length === 0 ? (
          <p className="text-ink-soft">The simulation did not open.</p>
        ) : (
          <div className="grid gap-10">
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
