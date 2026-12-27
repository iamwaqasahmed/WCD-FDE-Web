import { topicClusterNav } from "@/content/product-nav";
import { topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import type { TopicPage } from "@/content/topics";
import type { ProductMenu, ProductMove, ProductNavItem } from "./nav-types";

export function topicsMenu({
  pages,
  active,
  previous,
  next,
}: {
  pages: TopicCard[];
  active?: string;
  previous?: TopicPage | null;
  next?: TopicPage | null;
}): ProductMenu {
  const first = pages[0];
  return {
    label: "Topics",
    items: topicsClusterItems(pages, active),
    back: topicsBack(active, previous),
    forward: topicsForward(active, first, next),
  };
}

export function topicsClusterItems(pages: TopicCard[], active?: string): ProductNavItem[] {
  const current = pages.find((page) => page.slug === active);
  return [
    { id: "home", href: "/topics", label: "Topics", current: !active },
    ...topicClusterNav.map((item) => {
      const first = firstInCluster(pages, item.cluster);
      return {
        id: item.id,
        href: first ? topicPath(first.slug) : "/topics",
        label: item.label,
        current: clusterMatches(current, item.cluster),
      };
    }),
  ];
}

export function firstInCluster(pages: TopicCard[], cluster: string): TopicCard | undefined {
  if (cluster === "Prep") return pages.find((page) => page.kind === "prep");
  if (cluster === "Context") return pages.find((page) => page.kind === "context");
  return pages.find((page) => page.kind === "core" && page.cluster === cluster);
}

function topicsBack(active: string | undefined, previous?: TopicPage | null): ProductMove {
  if (!active) return { label: "Back", disabled: true };
  if (previous) return { href: topicPath(previous.slug), label: `Back to ${previous.id ?? previous.title}` };
  return { href: "/topics", label: "Back to Topics" };
}

function topicsForward(active: string | undefined, first: TopicCard | undefined, next?: TopicPage | null): ProductMove {
  if (!active) {
    return first ? { href: topicPath(first.slug), label: `Forward to ${first.id ?? first.title}` } : { label: "Forward", disabled: true };
  }
  if (next) return { href: topicPath(next.slug), label: `Forward to ${next.id ?? next.title}` };
  return { href: "/topics", label: "Back to Topics" };
}

function clusterMatches(page: TopicCard | undefined, cluster: string): boolean {
  if (!page) return false;
  if (cluster === "Prep") return page.kind === "prep";
  if (cluster === "Context") return page.kind === "context";
  return page.cluster === cluster;
}
