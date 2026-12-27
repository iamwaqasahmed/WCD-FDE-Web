"use client";

import { useEffect, useMemo, useState } from "react";
import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { topicClusters, topicMenuLabel, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";

export function TopicsPane({ pages, active }: { pages: TopicCard[]; active?: string }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => filterPages(pages, query), [pages, query]);

  useEffect(() => {
    if (!active) return;
    function reveal() {
      document.querySelectorAll(`[data-topic="${active}"]`).forEach((node) => {
        if (node instanceof HTMLElement && node.offsetParent) node.scrollIntoView({ block: "center" });
      });
    }
    reveal();
    const observer = new MutationObserver(reveal);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-nav-pane"] });
    return () => observer.disconnect();
  }, [active]);

  return (
    <div>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Filter topics"
        aria-label="Filter topics"
        className="focus-ring mb-3 w-full rounded-lg border border-line bg-paper px-2.5 py-2 text-sm text-ink"
      />
      <TopicGroup label="Front matter" pages={filtered.filter((page) => page.kind === "front")} active={active} />
      {topicClusters.map((cluster) => (
        <TopicGroup
          key={cluster}
          label={cluster}
          pages={filtered.filter((page) => page.kind === "core" && page.cluster === cluster)}
          active={active}
        />
      ))}
      <TopicGroup label="Prep" pages={filtered.filter((page) => page.kind === "prep")} active={active} />
      <TopicGroup label="Context" pages={filtered.filter((page) => page.kind === "context")} active={active} />
      <TopicGroup label="Back matter" pages={filtered.filter((page) => page.kind === "back")} active={active} />
    </div>
  );
}

function TopicGroup({ label, pages, active }: { label: string; pages: TopicCard[]; active?: string }) {
  if (!pages.length) return null;
  return (
    <PaneGroup label={label}>
      {pages.map((page) => (
        <TopicLink key={page.slug} page={page} active={active} />
      ))}
    </PaneGroup>
  );
}

function TopicLink({ page, active }: { page: TopicCard; active?: string }) {
  return (
    <div data-topic={page.slug}>
      <PaneItem
        href={topicPath(page.slug)}
        current={page.slug === active}
        mark={page.id}
        title={page.id ? page.title : topicMenuLabel(page)}
      />
    </div>
  );
}

function filterPages(pages: TopicCard[], query: string): TopicCard[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return pages;
  return pages.filter((page) => `${page.id ?? ""} ${page.title} ${page.line}`.toLowerCase().includes(needle));
}
