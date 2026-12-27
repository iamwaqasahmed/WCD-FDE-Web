import Link from "next/link";
import { isWeekLecture, lectureMenuLabel, lecturePath } from "@/content/lectures";
import type { LectureCard } from "@/server/lectures";

export function LectureRail({ pages, active }: { pages: LectureCard[]; active: string }) {
  return (
    <nav
      className="sticky top-[var(--course-bar)] hidden h-[calc(100dvh-var(--course-bar))] overflow-y-auto border-r border-line px-3 py-6 lg:block"
      aria-label="Lecture notes"
    >
      <p className="px-2 text-xs font-semibold tracking-[0.16em] text-gold uppercase">Story</p>
      <RailGroup label="Front matter" pages={pages.filter((page) => page.kind === "front")} active={active} />
      {[1, 2, 3, 4].map((week) => (
        <RailGroup
          key={week}
          label={`Week ${week}`}
          pages={pages.filter((page) => isWeekLecture(page) && page.week === week)}
          active={active}
        />
      ))}
      <RailGroup label="Back matter" pages={pages.filter((page) => page.kind === "back")} active={active} />
      <RailGroup label="Instructor" pages={pages.filter((page) => page.kind === "plan")} active={active} />
    </nav>
  );
}

function RailGroup({ label, pages, active }: { label: string; pages: LectureCard[]; active: string }) {
  if (!pages.length) return null;
  return (
    <div className="mt-5">
      <p className="px-2 text-xs font-semibold text-ink-soft">{label}</p>
      <ol className="mt-2 grid gap-1">
        {pages.map((page) => (
          <li key={page.slug}>
            <RailLink page={page} current={page.slug === active} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function RailLink({ page, current }: { page: LectureCard; current: boolean }) {
  const face = current ? "bg-pine-fill text-on-pine" : "text-ink hover:bg-paper-2";
  return (
    <Link
      href={lecturePath(page.slug)}
      aria-current={current ? "page" : undefined}
      className={`focus-ring flex min-h-11 w-full items-start gap-2 rounded-xl px-2 py-2 ${face}`}
    >
      {isWeekLecture(page) && page.day ? (
        <span className={`mt-0.5 w-6 shrink-0 text-xs font-bold tabular-nums ${current ? "text-on-pine" : "text-ink-soft"}`}>
          {page.kind === "expert" ? "Ex" : String(page.day).padStart(2, "0")}
        </span>
      ) : null}
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{lectureMenuLabel(page)}</span>
        {page.locked ? (
          <span className={`mt-0.5 text-xs ${current ? "text-on-pine-soft" : "text-lock"}`}>Sample only</span>
        ) : null}
      </span>
    </Link>
  );
}
