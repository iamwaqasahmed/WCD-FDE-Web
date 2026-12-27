import Link from "next/link";
import { topicClusters, topicMenuLabel, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";

export function TopicRail({ pages, active }: { pages: TopicCard[]; active: string }) {
  return (
    <nav
      className="sticky top-[var(--course-bar)] hidden h-[calc(100dvh-var(--course-bar))] overflow-y-auto border-r border-line px-3 py-6 lg:block"
      aria-label="Topics"
    >
      <p className="px-2 text-xs font-semibold tracking-[0.16em] text-gold uppercase">Field Library</p>
      <RailGroup label="Front matter" pages={pages.filter((page) => page.kind === "front")} active={active} />
      {topicClusters.map((cluster) => (
        <RailGroup
          key={cluster}
          label={cluster}
          pages={pages.filter((page) => page.kind === "core" && page.cluster === cluster)}
          active={active}
        />
      ))}
      <RailGroup label="Prep" pages={pages.filter((page) => page.kind === "prep")} active={active} />
      <RailGroup label="Context" pages={pages.filter((page) => page.kind === "context")} active={active} />
      <RailGroup label="Back matter" pages={pages.filter((page) => page.kind === "back")} active={active} />
    </nav>
  );
}

function RailGroup({ label, pages, active }: { label: string; pages: TopicCard[]; active: string }) {
  if (!pages.length) return null;
  return (
    <div className="mt-5">
      <p className="px-2 text-xs font-semibold text-ink-soft">{label}</p>
      <ol className="mt-2 grid gap-1">
        {pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={topicPath(page.slug)}
              aria-current={page.slug === active ? "page" : undefined}
              className={`focus-ring flex min-h-11 w-full items-start rounded-xl px-2 py-2 text-sm ${
                page.slug === active ? "bg-pine text-on-pine" : "text-ink hover:bg-paper-2"
              }`}
            >
              {topicMenuLabel(page)}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
