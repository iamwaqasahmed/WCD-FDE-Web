import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { topicClusters, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { TopicMarkdown } from "./TopicMarkdown";
import { TopicRail } from "./TopicRail";

export function TopicsHome({
  heading,
  text,
  pages,
}: {
  heading: string;
  text: string;
  pages: TopicCard[];
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="topics" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <TopicRail pages={pages} active="" />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">The topic library</p>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{heading}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Open any topic at any time. Course days stay locked. Lectures stay tied to the day. Topics stay open.
            </p>
            <ButtonLink href={topicPath("t01")} className="mt-5">
              Open T01
            </ButtonLink>
          </header>
          <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
            <TopicMarkdown text={text} from="README.md" />
            <HomeLists pages={pages} />
          </div>
        </main>
      </div>
      <CourseFooter href="/course" label="The course" />
    </div>
  );
}

function HomeLists({ pages }: { pages: TopicCard[] }) {
  return (
    <div className="mt-12 grid gap-8">
      <HomeGroup title="Front matter" pages={pages.filter((page) => page.kind === "front")} />
      {topicClusters.map((cluster) => (
        <HomeGroup
          key={cluster}
          title={cluster}
          pages={pages.filter((page) => page.kind === "core" && page.cluster === cluster)}
        />
      ))}
      <HomeGroup title="Prep" pages={pages.filter((page) => page.kind === "prep")} />
      <HomeGroup title="Context" pages={pages.filter((page) => page.kind === "context")} />
      <HomeGroup title="Back matter" pages={pages.filter((page) => page.kind === "back")} />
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
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
