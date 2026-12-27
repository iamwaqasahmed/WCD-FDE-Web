import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { LockMark } from "@/components/ui/marks";
import { isWeekLecture, lecturePath } from "@/content/lectures";
import type { LectureCard } from "@/server/lectures";
import { LectureMarkdown } from "./LectureMarkdown";
import { LectureRail } from "./LectureRail";

export function LecturesHome({
  heading,
  text,
  pages,
}: {
  heading: string;
  text: string;
  pages: LectureCard[];
}) {
  const firstOpen = pages.find((page) => page.kind === "day" && !page.locked) ?? pages[0];

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="lectures" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <LectureRail pages={pages} active="" />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">The lecture book</p>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{heading}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Read the front matter once. Then, each morning, read that day&apos;s chapter before you open the lab. The expert companion is the after-class defense.
            </p>
            {firstOpen ? (
              <ButtonLink href={lecturePath(firstOpen.slug)} className="mt-5">
                {firstOpen.kind === "day" ? `Open ${firstOpen.title}` : "Open the preface"}
              </ButtonLink>
            ) : null}
          </header>
          <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
            <LectureMarkdown text={text} from="README.md" />
            <HomeLists pages={pages} />
          </div>
        </main>
      </div>
      <CourseFooter href="/course" label="The course" />
    </div>
  );
}

function HomeLists({ pages }: { pages: LectureCard[] }) {
  return (
    <div className="mt-12 grid gap-8">
      <HomeGroup title="Front matter" pages={pages.filter((page) => page.kind === "front")} />
      {[1, 2, 3, 4].map((week) => (
        <HomeGroup
          key={week}
          title={`Week ${week}`}
          pages={pages.filter((page) => isWeekLecture(page) && page.week === week)}
        />
      ))}
      <HomeGroup title="Back matter" pages={pages.filter((page) => page.kind === "back")} />
    </div>
  );
}

function HomeGroup({ title, pages }: { title: string; pages: LectureCard[] }) {
  return (
    <section>
      <h2 className="serif text-2xl text-ink">{title}</h2>
      <ul className="mt-3 grid gap-2">
        {pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={lecturePath(page.slug)}
              className="focus-ring flex items-start justify-between gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-pine/30"
            >
              <span>
                <span className="block font-semibold text-ink">{page.heading}</span>
                <span className="mt-0.5 block text-sm text-ink-soft">{page.line}</span>
              </span>
              {page.locked ? (
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-lock">
                  <LockMark className="size-3.5" />
                  Locked
                </span>
              ) : (
                <span className="text-sm font-semibold text-pine">Read</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
