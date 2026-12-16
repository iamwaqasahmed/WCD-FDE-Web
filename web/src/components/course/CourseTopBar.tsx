import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { overviewPath, simulationPath } from "@/content/routes";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { CourseWeekMenu } from "./CourseWeekMenu";
import { currentWeek, placeWeeks } from "./course-place";

export function CourseTopBar({
  modules,
  lessons,
  continueId,
  continueLesson,
  resume,
  passed,
  total,
}: {
  modules: CourseModule[];
  lessons: CatalogLesson[];
  continueId: string | null;
  continueLesson: CatalogLesson | null;
  resume: string | null;
  passed: number;
  total: number;
}) {
  const weeks = placeWeeks(modules, lessons, continueId);
  const current = currentWeek(weeks);
  const day = continueLesson?.lesson ?? 1;
  const action = resume ? `Continue Day ${day}` : "Begin Day 1";

  return (
    <header className="course-nav sticky top-0 z-20 text-ink">
      <div className="mx-auto flex h-[var(--course-bar)] max-w-7xl items-center gap-3 px-6 lg:px-8">
        <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
          Al-Waha
        </Link>
        <Link
          href={overviewPath}
          className="focus-ring hidden rounded-full px-2.5 py-1 text-sm font-medium text-ink-soft hover:bg-pine-mist hover:text-pine lg:inline-flex"
        >
          Overview
        </Link>
        <Link
          href={simulationPath}
          className="focus-ring hidden rounded-full px-2.5 py-1 text-sm font-medium text-ink-soft hover:bg-pine-mist hover:text-pine sm:inline-flex"
        >
          Simulation
        </Link>
        {current ? <CourseWeekMenu weeks={weeks} current={current} /> : null}
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <p className="hidden text-sm font-semibold text-pine tabular-nums md:block">
            {passed} of {total} days
          </p>
          {continueId ? <ButtonLink href={`/lessons/${continueId}`}>{action}</ButtonLink> : null}
        </div>
      </div>
    </header>
  );
}
