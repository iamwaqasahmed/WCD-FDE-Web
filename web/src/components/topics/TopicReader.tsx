import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { topicsNavItems } from "@/components/nav/topics-nav";
import type { TopicCard, TopicPayload } from "@/server/topics";
import { TopicMarkdown } from "./TopicMarkdown";
import { TopicPager } from "./TopicPager";
import { TopicsPane } from "./TopicsPane";
import { TopicTools } from "./TopicTools";

export function TopicReader({ page, pages }: { page: TopicPayload; pages: TopicCard[] }) {
  return (
    <CourseFrame
      section="topics"
      productLabel="Topics"
      items={topicsNavItems(pages, page.slug)}
      pane={<TopicsPane pages={pages} active={page.slug} headings={page.headings} />}
      paneLabel="This cluster"
      paneRailLabel="Topics"
      footer={<CourseFooter href="/topics" label="Topics" />}
    >
      <main className="min-w-0">
        <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{kicker(page)}</p>
          <h1 className="serif mt-2 text-4xl leading-tight text-ink">{page.heading}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{page.line}</p>
          <TopicTools slug={page.slug} headings={page.headings} />
        </header>
        <article className="mx-auto max-w-5xl px-6 py-8 lg:px-10">
          <TopicMarkdown text={page.text} from={page.file} />
          <TopicPager previous={page.previous} next={page.next} related={page.related} />
        </article>
      </main>
    </CourseFrame>
  );
}

function kicker(page: TopicPayload): string {
  if (page.kind === "front") return "Front matter";
  if (page.kind === "back") return "Back matter";
  if (page.kind === "prep") return "Prep";
  if (page.kind === "context") return "Context";
  return page.cluster ?? "Topic";
}
