import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { overviewPath } from "@/content/routes";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { CourseWeekMenu } from "./CourseWeekMenu";
import { currentWeek, placeWeeks } from "./course-place";
import { SiteLinks } from "./SiteLinks";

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
        <SiteLinks current="course" />
        {current ? (
          <div className="hidden min-w-0 md:block">
            <CourseWeekMenu weeks={weeks} current={current} />
          </div>
        ) : null}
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
