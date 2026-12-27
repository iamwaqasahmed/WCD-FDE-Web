import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { libraryPaths } from "@/content/library-paths";
import { topicClusters, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { TopicSearch } from "./TopicSearch";

export function TopicsHome({ pages }: { pages: TopicCard[] }) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="library" />
      <main className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Field Library</p>
        <h1 className="serif mt-2 text-4xl leading-tight text-ink">Open any topic</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Search, follow a path, or browse a cluster. Topics stay open. A skim is 15 to 20 minutes. Full study is 60 to
          90 minutes.
        </p>
        <div className="mt-6">
          <TopicSearch />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href={topicPath("t01")}>Free sample: T01</ButtonLink>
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
        <HomeLists pages={pages} />
        <p className="mt-10 text-sm text-ink-soft">
          <Link href={topicPath("how-to-use")} className="font-semibold text-pine">
            How to use this library
          </Link>
        </p>
      </main>
      <CourseFooter href="/topics" label="The library" />
    </div>
  );
}

function HomeLists({ pages }: { pages: TopicCard[] }) {
  return (
    <div className="mt-12 grid gap-8">
      {topicClusters.map((cluster) => (
        <HomeGroup
          key={cluster}
          title={cluster}
          pages={pages.filter((page) => page.kind === "core" && page.cluster === cluster)}
        />
      ))}
      <HomeGroup title="Prep" pages={pages.filter((page) => page.kind === "prep")} />
      <HomeGroup title="Context" pages={pages.filter((page) => page.kind === "context")} />
    </div>
  );
}

function HomeGroup({ title, pages }: { title: string; pages: TopicCard[] }) {
  return (
    <section>
      <h2 className="serif text-2xl text-ink">{title}</h2>
      <ul className="mt-3 grid gap-2">
        {pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={topicPath(page.slug)}
              className="focus-ring flex items-start justify-between gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-pine/30"
            >
              <span>
                <span className="block font-semibold text-ink">
                  {page.id ? `${page.id} ` : ""}
                  {page.heading}
                </span>
                <span className="mt-0.5 block text-sm text-ink-soft">{page.line}</span>
              </span>
              {page.locked ? <span className="text-sm font-semibold text-lock">Sample only</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
