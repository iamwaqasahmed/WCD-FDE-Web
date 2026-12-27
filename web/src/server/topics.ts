import { findTopic, topicHome, topicPages, type TopicPage } from "@/content/topics";
import { readTopic, topicBody, topicHeading } from "./topic-paths";
import { hideInstructorSpine, sectionHeadings } from "./markdown-sections";
import { canOpenLibrary, readEntitlements } from "./entitlements";

export type TopicCard = TopicPage & {
  heading: string;
  locked: boolean;
};

export type TopicPayload = TopicCard & {
  text: string;
  previous: TopicPage | null;
  next: TopicPage | null;
  headings: { id: string; label: string; n: number | null }[];
  related: TopicPage[];
};

export async function topicCatalog(userId: string | null = null): Promise<TopicCard[]> {
  const owned = await readEntitlements(userId);
  return topicPages.map((page) => cardFor(page, owned));
}

export function topicHomePayload(): { heading: string; text: string } {
  const text = readTopic(topicHome.file);
  return { heading: topicHeading(text, topicHome.title), text: topicBody(text) };
}

export async function topicPayload(
  slug: string,
  userId: string | null,
): Promise<TopicPayload | { error: string; status: number }> {
  const page = findTopic(slug);
  if (!page) return { error: "Unknown topic page.", status: 404 };
  const owned = await readEntitlements(userId);
  const card = cardFor(page, owned);
  if (card.locked) {
    return { ...card, text: "", headings: [], related: relatedOf(page), ...neighborsOf(page.slug) };
  }
  const raw = readTopic(page.file);
  const text = hideInstructorSpine(topicBody(raw));
  return {
    ...card,
    heading: topicHeading(raw, page.title),
    text,
    headings: sectionHeadings(text),
    related: relatedOf(page),
    ...neighborsOf(page.slug),
  };
}

function cardFor(page: TopicPage, owned: Awaited<ReturnType<typeof readEntitlements>>): TopicCard {
  const locked = !canOpenLibrary(owned, page.slug);
  let heading = page.title;
  if (!locked) {
    try {
      heading = topicHeading(readTopic(page.file), page.title);
    } catch {
      heading = page.title;
    }
  }
  return { ...page, heading, locked };
}

function neighborsOf(slug: string): { previous: TopicPage | null; next: TopicPage | null } {
  const index = topicPages.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? topicPages[index - 1] : null,
    next: index >= 0 && index < topicPages.length - 1 ? topicPages[index + 1] : null,
  };
}

function relatedOf(page: TopicPage): TopicPage[] {
  return topicPages
    .filter((item) => item.slug !== page.slug && item.cluster && item.cluster === page.cluster)
    .slice(0, 4);
}
