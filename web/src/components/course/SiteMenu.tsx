"use client";

import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { overviewPath, type SiteSection } from "@/content/routes";
import { InstructorToggle } from "./InstructorToggle";
import { SiteLinks } from "./SiteLinks";

export function SiteMenu({ current }: { current: SiteSection }) {
  return (
    <header className="course-nav sticky top-0 z-20 text-ink">
      <div className="mx-auto flex min-h-[var(--course-bar)] max-w-7xl flex-col justify-center gap-2 px-4 py-2 md:h-[var(--course-bar)] md:flex-row md:items-center md:gap-4 md:px-6 md:py-0 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
            FDE
          </Link>
          <div className="hidden min-w-0 md:block">
            <SiteLinks current={current} />
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <InstructorToggle />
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
