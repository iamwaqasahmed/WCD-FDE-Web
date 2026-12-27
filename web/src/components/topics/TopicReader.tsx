import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { OnThisPage } from "@/components/read/OnThisPage";
import { PageIntro } from "@/components/read/PageIntro";
import type { TopicCard, TopicPayload } from "@/server/topics";
import { TopicMarkdown } from "./TopicMarkdown";
import { TopicPager } from "./TopicPager";
import { TopicsPane } from "./TopicsPane";
import { TopicTools } from "./TopicTools";

export function TopicReader({ page, pages }: { page: TopicPayload; pages: TopicCard[] }) {
  const place = page.id ? `Topics · ${page.id}` : `Topics · ${page.title}`;
  return (
    <CourseFrame
      section="topics"
      place={place}
      pane={<TopicsPane pages={pages} active={page.slug} />}
      paneLabel="Contents"
      paneRailLabel="Topics"
      footer={<CourseFooter href="/topics" label="Topics" />}
    >
      <main className="read-page pb-16">
        <PageIntro kicker={kicker(page)} title={page.heading} dek={page.line} meta={timeFor(page)} />
        <TopicTools slug={page.slug} />
        <OnThisPage headings={page.headings} />
        <article className="py-8">
          <TopicMarkdown text={page.text} from={page.file} />
          <TopicPager previous={page.previous} next={page.next} related={page.related} />
        </article>
      </main>
    </CourseFrame>
  );
}

function kicker(page: TopicPayload): string {
  if (page.kind === "front") return "Topics · Front matter";
  if (page.kind === "back") return "Topics · Back matter";
  if (page.kind === "prep") return "Topics · Prep";
  if (page.kind === "context") return "Topics · Context";
  return page.cluster ? `Topics · ${page.cluster}` : "Topics";
}

function timeFor(page: TopicPayload): string {
  if (page.kind === "core") return "Skim 15 to 20 minutes. Full study 60 to 90 minutes.";
  return "Open this page when you need it. Nothing here is locked.";
}
