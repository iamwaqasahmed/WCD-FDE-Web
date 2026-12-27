import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import type { TopicCard, TopicPayload } from "@/server/topics";
import { TopicMarkdown } from "./TopicMarkdown";
import { TopicMenu } from "./TopicMenu";
import { TopicPager } from "./TopicPager";
import { TopicRail } from "./TopicRail";
import { TopicTools } from "./TopicTools";

export function TopicReader({ page, pages }: { page: TopicPayload; pages: TopicCard[] }) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="library" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <TopicRail pages={pages} active={page.slug} />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{kicker(page)}</p>
              <TopicMenu pages={pages} active={page.slug} />
            </div>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{page.heading}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{page.line}</p>
            {!page.locked ? <TopicTools slug={page.slug} headings={page.headings} /> : null}
          </header>
          <article className="mx-auto max-w-5xl px-6 py-8 lg:px-10">
            {page.locked ? (
              <div className="rounded-2xl border border-line bg-paper-raised px-6 py-8">
                <p className="font-semibold text-lock">This topic is outside the free sample</p>
                <p className="mt-3 text-ink-soft">T01 and the catalog stay free. Enrollment for the full library is closed until checkout is live.</p>
                <ButtonLink href="/topics/t01" className="mt-5">
                  Open T01
                </ButtonLink>
              </div>
            ) : (
              <TopicMarkdown text={page.text} from={page.file} />
            )}
            <TopicPager previous={page.previous} next={page.next} related={page.related} />
          </article>
        </main>
      </div>
      <CourseFooter href="/topics" label="The library" />
    </div>
  );
}

function kicker(page: TopicPayload): string {
  if (page.kind === "front") return "Front matter";
  if (page.kind === "back") return "Back matter";
  if (page.kind === "prep") return "Prep";
  if (page.kind === "context") return "Context";
  return page.cluster ?? "Topic";
}
