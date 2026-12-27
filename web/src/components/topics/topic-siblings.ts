import { topicClusters } from "@/content/topics";
import type { TopicCard } from "@/server/topics";

export type TopicGroup = { label: string; pages: TopicCard[] };

export function topicGroups(pages: TopicCard[]): TopicGroup[] {
  const groups: TopicGroup[] = [
    { label: "Front matter", pages: pages.filter((page) => page.kind === "front") },
    ...topicClusters.map((cluster) => ({
      label: cluster,
      pages: pages.filter((page) => page.kind === "core" && page.cluster === cluster),
    })),
    { label: "Prep", pages: pages.filter((page) => page.kind === "prep") },
    { label: "Context", pages: pages.filter((page) => page.kind === "context") },
    { label: "Back matter", pages: pages.filter((page) => page.kind === "back") },
  ];
  return groups.filter((group) => group.pages.length > 0);
}

export function topicSiblings(pages: TopicCard[], active?: string): { label: string; pages: TopicCard[] } {
  const current = pages.find((page) => page.slug === active);
  if (!current) return { label: "Topics", pages };
  if (current.kind === "core" && current.cluster) {
    return {
      label: current.cluster,
      pages: pages.filter((page) => page.kind === "core" && page.cluster === current.cluster),
    };
  }
  if (current.kind === "prep") {
    return { label: "Prep", pages: pages.filter((page) => page.kind === "prep") };
  }
  if (current.kind === "context") {
    return { label: "Context", pages: pages.filter((page) => page.kind === "context") };
  }
  if (current.kind === "front") {
    return { label: "Front matter", pages: pages.filter((page) => page.kind === "front") };
  }
  return { label: "Back matter", pages: pages.filter((page) => page.kind === "back") };
}

export function filterTopics(pages: TopicCard[], query: string): TopicCard[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return pages;
  return pages.filter((page) => `${page.id ?? ""} ${page.title} ${page.line}`.toLowerCase().includes(needle));
}
