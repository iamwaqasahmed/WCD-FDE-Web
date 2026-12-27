import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { DayTopics } from "@/components/topics/DayTopics";
import type { LectureCard, LecturePayload } from "@/server/lectures";
import { ChapterTools } from "./ChapterTools";
import { LectureLock } from "./LectureLock";
import { LectureMarkdown } from "./LectureMarkdown";
import { LectureMenu } from "./LectureMenu";
import { LecturePager } from "./LecturePager";
import { LectureRail } from "./LectureRail";

export function LectureReader({
  page,
  pages,
  canSimulate,
}: {
  page: LecturePayload;
  pages: LectureCard[];
  canSimulate: boolean;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="story" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <LectureRail pages={pages} active={page.slug} />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{kicker(page)}</p>
              <LectureMenu pages={pages} active={page.slug} />
            </div>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{page.heading}</h1>
            {page.kind === "day" || page.kind === "expert" ? (
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{page.line}</p>
            ) : (
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{page.line}</p>
            )}
            {!page.locked ? (
              <ChapterTools
                slug={page.slug}
                mode={page.mode}
                headings={page.headings}
                lessonId={page.lessonId}
                canSimulate={canSimulate}
              />
            ) : null}
            {page.lessonId ? <DayTopics lessonId={page.lessonId} /> : null}
          </header>
          <article className="mx-auto max-w-5xl px-6 py-8 lg:px-10">
            {page.locked ? <LectureLock page={page} /> : <LectureMarkdown text={page.text} from={page.file} />}
            <LecturePager previous={page.previous} next={page.next} lessonId={page.lessonId} locked={page.locked} canSimulate={canSimulate} />
          </article>
        </main>
      </div>
      <CourseFooter href="/story" label="Story" />
    </div>
  );
}

function kicker(page: LecturePayload): string {
  if (page.kind === "front") return "Front matter";
  if (page.kind === "back") return "Back matter";
  if (page.kind === "expert") return `${page.line} · Optional companion`;
  if (page.kind === "plan") return "Instructor";
  return page.line;
}
