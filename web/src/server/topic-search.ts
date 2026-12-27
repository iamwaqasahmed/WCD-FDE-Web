import { visibleTopics } from "@/content/topics";
import { readTopic, topicBody } from "./topic-paths";
import { studentTopicText } from "./instructor-copy";

export type TopicSearchHit = {
  slug: string;
  title: string;
  line: string;
  id?: string;
  snippet: string;
};

export function searchTopics(query: string, instructor = false, limit = 20): TopicSearchHit[] {
  const needle = query.trim().toLowerCase();
  if (needle.length < 2) return [];
  const ranked: { score: number; hit: TopicSearchHit }[] = [];
  for (const page of visibleTopics(instructor)) {
    let body = "";
    try {
      const raw = topicBody(readTopic(page.file));
      body = instructor ? raw : studentTopicText(raw);
    } catch {
      body = "";
    }
    const title = `${page.id ?? ""} ${page.slug} ${page.file} ${page.title} ${page.line}`.toLowerCase();
    const headings = headingsOf(body).toLowerCase();
    const hay = `${title} ${page.cluster ?? ""} ${headings} ${body}`.toLowerCase();
    if (!matches(hay, needle)) continue;
    const score =
      (matches(title, needle) ? 8 : 0) +
      (matches(headings, needle) ? 4 : 0) +
      (page.kind === "core" || page.kind === "prep" || page.kind === "context" ? 2 : 0);
    ranked.push({
      score,
      hit: {
        slug: page.slug,
        title: page.title,
        line: page.line,
        id: page.id,
        snippet: snippetOf(body, needle) || page.line,
      },
    });
  }
  return ranked
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.hit);
}

function matches(hay: string, needle: string): boolean {
  if (needle.length <= 3) {
    return new RegExp(`\\b${escapeRegExp(needle)}\\b`, "i").test(hay);
  }
  return hay.includes(needle);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function headingsOf(text: string): string {
  return [...text.matchAll(/^##\s+(.+)$/gm)].map((match) => match[1]).join(" ");
}

function snippetOf(text: string, needle: string): string {
  const plain = text.replace(/[#*_`]/g, " ").replace(/\s+/g, " ").trim();
  const at = plain.toLowerCase().indexOf(needle);
  if (at < 0) return plain.slice(0, 160);
  const start = Math.max(0, at - 60);
  return `${start > 0 ? "…" : ""}${plain.slice(start, start + 160)}…`;
}
