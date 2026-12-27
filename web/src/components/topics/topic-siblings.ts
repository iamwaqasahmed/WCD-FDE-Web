import type { TopicCard } from "@/server/topics";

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
