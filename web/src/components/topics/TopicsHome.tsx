import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { PageIntro } from "@/components/read/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { libraryPaths } from "@/content/library-paths";
import { topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { topicGroups } from "./topic-siblings";
import { TopicSearch } from "./TopicSearch";
import { TopicsPane } from "./TopicsPane";

export function TopicsHome({ pages }: { pages: TopicCard[] }) {
  const groups = topicGroups(pages);

  return (
    <CourseFrame
      section="topics"
      place="Topics"
      pane={<TopicsPane pages={pages} />}
      paneLabel="Contents"
      paneRailLabel="Topics"
      footer={<CourseFooter href="/topics" label="Topics" />}
    >
      <main className="read-page pb-16">
        <PageIntro
          kicker="Topics"
          title="Open any topic"
          dek="Search, follow a path, or open a cluster from Contents. Every topic is open. A skim is 15 to 20 minutes. Full study is 60 to 90 minutes."
        />
        <div className="mt-6">
          <TopicSearch />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href={topicPath("t01")}>Open T01</ButtonLink>
          <ButtonLink href={topicPath("p01")} variant="quiet">
            Need the floor? Open P01
          </ButtonLink>
        </div>
        <section className="mt-12">
          <h2 className="serif text-2xl text-ink">Suggested paths</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {libraryPaths.map((path) => (
              <li key={path.id} className="py-4">
                <p className="font-semibold text-ink">{path.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{path.line}</p>
                <p className="mt-2 text-sm">
                  <Link href={topicPath(path.slugs[0])} className="font-semibold text-pine hover:underline">
                    Start this path
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="serif text-2xl text-ink">Clusters</h2>
          <p className="mt-2 text-ink-soft">Open Contents for every topic. These are the groups.</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {groups.map((group) => (
              <li key={group.label} className="py-3">
                <Link href={topicPath(group.pages[0].slug)} className="focus-ring font-semibold text-pine hover:underline">
                  {group.label}
                </Link>
                <p className="mt-1 text-sm text-ink-soft">
                  {group.pages.length} {group.pages.length === 1 ? "page" : "pages"}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-10 text-sm text-ink-soft">
          <Link href={topicPath("how-to-use")} className="font-semibold text-pine hover:underline">
            How to use this library
          </Link>
        </p>
      </main>
    </CourseFrame>
  );
}
