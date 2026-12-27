"use client";

import { useEffect, useMemo, useState } from "react";
import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { topicMenuLabel, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { filterTopics, topicSiblings } from "./topic-siblings";

export function TopicsPane({
  pages,
  active,
  headings = [],
}: {
  pages: TopicCard[];
  active?: string;
  headings?: { id: string; label: string }[];
}) {
  const [query, setQuery] = useState("");
  const siblings = useMemo(() => topicSiblings(pages, active), [pages, active]);
  const listed = useMemo(
    () => (query.trim() ? filterTopics(pages, query) : siblings.pages),
    [pages, query, siblings.pages],
  );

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
        placeholder="Find a topic"
        aria-label="Find a topic"
        className="focus-ring mb-3 w-full rounded-lg border border-line bg-paper px-2.5 py-2 text-sm text-ink"
      />
      <PaneGroup label={query.trim() ? "Matches" : siblings.label}>
        {listed.map((page) => (
          <TopicLink key={page.slug} page={page} active={active} />
        ))}
      </PaneGroup>
      {headings.length > 0 && !query.trim() ? (
        <PaneGroup label="On this page">
          {headings.map((heading) => (
            <PaneItem key={heading.id} href={`#${heading.id}`} title={heading.label} />
          ))}
        </PaneGroup>
      ) : null}
    </div>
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
