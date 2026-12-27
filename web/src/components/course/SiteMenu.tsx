"use client";

import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { overviewPath, type SiteSection } from "@/content/routes";
import { AppearanceTools } from "./AppearanceTools";
import { InstructorToggle } from "./InstructorToggle";
import { SiteLinks } from "./SiteLinks";

export function SiteMenu({ current }: { current: SiteSection }) {
  return (
    <header className="course-nav sticky top-0 z-30 text-ink">
      <div className="flex min-h-[var(--site-bar)] flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1 sm:h-[var(--site-bar)] sm:flex-nowrap sm:gap-3 sm:py-0 md:gap-4 md:px-5">
        <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
          FDE
        </Link>
        <div className="min-w-0 flex-1">
          <SiteLinks current={current} />
        </div>
        <div className="flex w-full shrink-0 items-center justify-end gap-1.5 sm:w-auto sm:gap-2">
          <AppearanceTools />
          <InstructorToggle />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
