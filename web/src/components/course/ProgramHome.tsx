"use client";

import { Skeleton } from "@/components/ui/Skeleton";
import { CourseHero } from "./CourseHero";
import { ProgramOverview } from "./ProgramOverview";
import { SitePlaces } from "./SitePlaces";
import { ProgramTopBar } from "./ProgramTopBar";
import { StartCourseCard } from "./StartCourseCard";
import { useCourseCatalog } from "./use-catalog";

export function ProgramHome() {
  const { catalog, begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/course";

  return (
    <>
      <ProgramTopBar begun={begun} href={continueHref} />
      <section className="course-hero relative overflow-hidden text-paper">
        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,22rem)] lg:items-start lg:gap-10 lg:px-8 lg:py-14">
          <CourseHero />
          <div className="mt-10 lg:mt-2">
            <StartCourseCard begun={begun} href={continueHref} />
          </div>
        </div>
      </section>
      <SitePlaces />
      {catalog ? (
        <ProgramOverview modules={catalog.modules} lessons={catalog.lessons} />
      ) : (
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-6 h-40 w-full rounded-2xl" />
        </div>
      )}
    </>
  );
}
