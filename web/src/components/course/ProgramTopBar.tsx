import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { coursePath, overviewPath } from "@/content/routes";
import { SiteLinks } from "./SiteLinks";

export function ProgramTopBar({
  begun,
  href = coursePath,
  current = "overview",
}: {
  begun: boolean;
  href?: string;
  current?: "overview" | "simulation";
}) {
  const action = begun ? "Continue the course" : "Start the course";
  return (
    <header className="course-nav sticky top-0 z-20 text-ink">
      <div className="mx-auto flex h-[var(--course-bar)] max-w-7xl items-center gap-3 px-6 lg:px-8">
        <Link href={overviewPath} className="focus-ring serif shrink-0 rounded-lg text-lg leading-none text-pine">
          Al-Waha
        </Link>
        <SiteLinks current={current} />
        <ButtonLink href={href} className="ml-auto px-3 sm:px-4">
          <span className="sm:hidden">{begun ? "Continue" : "Start"}</span>
          <span className="hidden sm:inline">{action}</span>
        </ButtonLink>
      </div>
    </header>
  );
}
