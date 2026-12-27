import { findTopic, topicHome, visibleTopics, type TopicPage } from "@/content/topics";
import { readTopic, topicBody, topicHeading } from "./topic-paths";
import { instructorOn } from "./instructor";
import { studentTopicText } from "./instructor-copy";
import { sectionHeadings } from "./markdown-sections";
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
  const instructor = await instructorOn();
  return visibleTopics(instructor).map((page) => cardFor(page, owned));
}

export async function topicHomePayload(): Promise<{ heading: string; text: string }> {
  const text = readTopic(topicHome.file);
  const instructor = await instructorOn();
  const body = topicBody(text);
  return { heading: topicHeading(text, topicHome.title), text: instructor ? body : studentTopicText(body) };
}

export async function topicPayload(
  slug: string,
  userId: string | null,
): Promise<TopicPayload | { error: string; status: number }> {
  const page = findTopic(slug);
  if (!page) return { error: "Unknown topic page.", status: 404 };
  const instructor = await instructorOn();
  if (page.instructorOnly && !instructor) return { error: "Unknown topic page.", status: 404 };
  const owned = await readEntitlements(userId);
  const card = cardFor(page, owned);
  if (card.locked) {
    return { ...card, text: "", headings: [], related: relatedOf(page, instructor), ...neighborsOf(page.slug, instructor) };
  }
  const raw = readTopic(page.file);
  const body = topicBody(raw);
  const text = instructor ? body : studentTopicText(body);
  return {
    ...card,
    heading: topicHeading(raw, page.title),
    text,
    headings: sectionHeadings(text),
    related: relatedOf(page, instructor),
    ...neighborsOf(page.slug, instructor),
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

function neighborsOf(slug: string, instructor: boolean): { previous: TopicPage | null; next: TopicPage | null } {
  const pages = visibleTopics(instructor);
  const index = pages.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? pages[index - 1] : null,
    next: index >= 0 && index < pages.length - 1 ? pages[index + 1] : null,
  };
}

function relatedOf(page: TopicPage, instructor: boolean): TopicPage[] {
  return visibleTopics(instructor)
    .filter((item) => item.slug !== page.slug && item.cluster && item.cluster === page.cluster)
    .slice(0, 4);
}
