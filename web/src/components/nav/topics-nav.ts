import { topicClusterNav } from "@/content/product-nav";
import { topicPath } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import type { ProductNavItem } from "./nav-types";

export function topicsNavItems(pages: TopicCard[], active?: string): ProductNavItem[] {
  const current = pages.find((page) => page.slug === active);
  return [
    { id: "home", href: "/topics", label: "Home", current: !active },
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

function clusterMatches(page: TopicCard | undefined, cluster: string): boolean {
  if (!page) return false;
  if (cluster === "Prep") return page.kind === "prep";
  if (cluster === "Context") return page.kind === "context";
  return page.cluster === cluster;
}
