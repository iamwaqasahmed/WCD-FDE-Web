"use client";

import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { ButtonLink } from "@/components/ui/Button";
import { overviewPath, type SiteSection } from "@/content/routes";
import { CourseWeekMenu } from "./CourseWeekMenu";
import { currentWeek, placeWeeks } from "./course-place";
import { SiteLinks } from "./SiteLinks";
import { useCourseCatalog } from "./use-catalog";

export function SiteMenu({ current }: { current: SiteSection }) {
  const { catalog, resume, passed, continueId, continueLesson } = useCourseCatalog();
  const modules = catalog?.modules ?? [];
  const lessons = catalog?.lessons ?? [];
  const weeks = placeWeeks(modules, lessons, continueId);
  const week = currentWeek(weeks);
  const total = lessons.length || 20;
  const day = continueLesson?.lesson ?? 1;
  const action = resume ? `Continue Day ${day}` : "Begin Day 1";

  return (
    <header className="course-nav sticky top-0 z-20 text-ink">
      <div className="mx-auto flex min-h-[var(--course-bar)] max-w-7xl flex-col justify-center gap-1 px-4 py-2 md:h-[var(--course-bar)] md:flex-row md:items-center md:gap-3 md:px-6 md:py-0 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
            FDE
          </Link>
          <div className="hidden min-w-0 md:block">
            <SiteLinks current={current} />
          </div>
          {week ? (
            <div className="hidden min-w-0 md:block">
              <CourseWeekMenu weeks={weeks} current={week} />
            </div>
          ) : null}
          <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
            <p className="hidden text-sm font-semibold text-pine tabular-nums md:block">
              {passed} of {total} days
            </p>
            {continueId ? <ButtonLink href={`/lessons/${continueId}`}>{action}</ButtonLink> : null}
            <AccountMenu />
          </div>
        </div>
        <div className="md:hidden">
          <SiteLinks current={current} />
        </div>
      </div>
    </header>
  );
}
