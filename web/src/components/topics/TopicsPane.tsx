"use client";

import { useEffect, useMemo, useState } from "react";
import { PaneGroup, PaneItem } from "@/components/nav/PaneItem";
import { topicMenuLabel, topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { filterTopics, topicGroups } from "./topic-siblings";

export function TopicsPane({
  pages,
  active,
}: {
  pages: TopicCard[];
  active?: string;
}) {
  const [query, setQuery] = useState("");
  const groups = useMemo(() => topicGroups(pages), [pages]);
  const matches = useMemo(() => filterTopics(pages, query), [pages, query]);

  useEffect(() => {
    if (!active) return;
    function reveal() {
      document.querySelectorAll(`[data-topic="${active}"]`).forEach((node) => {
        if (!(node instanceof HTMLElement) || !node.offsetParent) return;
        const pane = node.closest(".overflow-y-auto");
        if (!(pane instanceof HTMLElement)) return;
        const paneBox = pane.getBoundingClientRect();
        const nodeBox = node.getBoundingClientRect();
        pane.scrollTop += nodeBox.top - paneBox.top - pane.clientHeight / 2 + nodeBox.height / 2;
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
        className="focus-ring mb-3 min-h-11 w-full rounded-lg border border-line bg-paper px-2.5 py-2 text-base text-ink"
      />
      {query.trim() ? (
        <PaneGroup label="Matches">
          {matches.map((page) => (
            <TopicLink key={page.slug} page={page} active={active} />
          ))}
        </PaneGroup>
      ) : (
        groups.map((group) => (
          <PaneGroup key={group.label} label={group.label}>
            {group.pages.map((page) => (
              <TopicLink key={page.slug} page={page} active={active} />
            ))}
          </PaneGroup>
        ))
      )}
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
