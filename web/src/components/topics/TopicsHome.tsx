import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { firstInCluster, topicsNavItems } from "@/components/nav/topics-nav";
import { ButtonLink } from "@/components/ui/Button";
import { libraryPaths } from "@/content/library-paths";
import { topicClusterNav } from "@/content/product-nav";
import { topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { TopicSearch } from "./TopicSearch";
import { TopicsPane } from "./TopicsPane";

export function TopicsHome({ pages }: { pages: TopicCard[] }) {
  return (
    <CourseFrame
      section="topics"
      productLabel="Topics"
      items={topicsNavItems(pages)}
      pane={<TopicsPane pages={pages} />}
      paneLabel="Topics"
      paneRailLabel="Topics"
      footer={<CourseFooter href="/topics" label="The library" />}
    >
      <main className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Topics</p>
        <h1 className="serif mt-2 text-4xl leading-tight text-ink">Open any topic</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Search, follow a path, or open a cluster from the bar above. Every topic is open to a guest and to a signed-in
          learner. A skim is 15 to 20 minutes. Full study is 60 to 90 minutes.
        </p>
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
          <ul className="mt-4 grid gap-3">
            {libraryPaths.map((path) => (
              <li key={path.id} className="rounded-xl border border-line bg-paper-raised px-4 py-3">
                <p className="font-semibold text-ink">{path.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{path.line}</p>
                <p className="mt-2 text-sm">
                  <Link href={topicPath(path.slugs[0])} className="font-semibold text-pine">
                    Start this path
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="serif text-2xl text-ink">Clusters</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {topicClusterNav.map((cluster) => {
              const first = firstInCluster(pages, cluster.cluster);
              const count = pages.filter((page) =>
                cluster.cluster === "Prep"
                  ? page.kind === "prep"
                  : cluster.cluster === "Context"
                    ? page.kind === "context"
                    : page.cluster === cluster.cluster,
              ).length;
              if (!first) return null;
              return (
                <li key={cluster.id}>
                  <Link
                    href={topicPath(first.slug)}
                    className="focus-ring block rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-pine/30"
                  >
                    <span className="block font-semibold text-ink">{cluster.cluster}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">
                      {count} {count === 1 ? "topic" : "topics"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <p className="mt-10 text-sm text-ink-soft">
          <Link href={topicPath("how-to-use")} className="font-semibold text-pine">
            How to use this library
          </Link>
        </p>
      </main>
    </CourseFrame>
  );
}
