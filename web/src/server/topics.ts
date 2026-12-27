import { findTopic, topicHome, topicPages, type TopicPage } from "@/content/topics";
import { readTopic, topicBody, topicHeading } from "./topic-paths";

export type TopicCard = TopicPage & {
  heading: string;
};

export type TopicPayload = TopicCard & {
  text: string;
  previous: TopicPage | null;
  next: TopicPage | null;
};

export function topicCatalog(): TopicCard[] {
  return topicPages.map((page) => cardFor(page));
}

export function topicHomePayload(): { heading: string; text: string } {
  const text = readTopic(topicHome.file);
  return { heading: topicHeading(text, topicHome.title), text: topicBody(text) };
}

export function topicPayload(slug: string): TopicPayload | { error: string; status: number } {
  const page = findTopic(slug);
  if (!page) return { error: "Unknown topic page.", status: 404 };
  const raw = readTopic(page.file);
  return {
    ...cardFor(page),
    heading: topicHeading(raw, page.title),
    text: topicBody(raw),
    ...neighborsOf(page.slug),
  };
}

function cardFor(page: TopicPage): TopicCard {
  let heading = page.title;
  try {
    heading = topicHeading(readTopic(page.file), page.title);
  } catch {
    heading = page.title;
  }
  return { ...page, heading };
}

function neighborsOf(slug: string): { previous: TopicPage | null; next: TopicPage | null } {
  const index = topicPages.findIndex((page) => page.slug === slug);
  return {
    previous: index > 0 ? topicPages[index - 1] : null,
    next: index >= 0 && index < topicPages.length - 1 ? topicPages[index + 1] : null,
  };
}
