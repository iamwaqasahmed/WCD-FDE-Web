"use client";

import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { overviewPath, type SiteSection } from "@/content/routes";
import { InstructorToggle } from "./InstructorToggle";
import { SiteLinks } from "./SiteLinks";

export function SiteMenu({ current }: { current: SiteSection }) {
  return (
    <header className="course-nav sticky top-0 z-30 text-ink">
      <div className="flex h-[var(--site-bar)] items-center gap-3 px-3 md:gap-4 md:px-5">
        <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
          FDE
        </Link>
        <div className="min-w-0 flex-1">
          <SiteLinks current={current} />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <InstructorToggle />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
