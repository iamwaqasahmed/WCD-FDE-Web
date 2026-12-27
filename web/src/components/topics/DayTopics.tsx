import { Nearby } from "@/components/read/Nearby";
import { findTopic, topicPath } from "@/content/topics";
import { topicsForLesson } from "@/content/topic-days";

export function DayTopics({ lessonId }: { lessonId: string }) {
  const slugs = topicsForLesson(lessonId);
  const items = slugs.flatMap((slug) => {
    const topic = findTopic(slug);
    if (!topic) return [];
    return [{ href: topicPath(slug), title: `${topic.id} ${topic.title}`, detail: topic.line }];
  });
  return (
    <Nearby
      label="Topics this morning typically needs"
      note="Optional lookup. These topics do not unlock the day, and they do not contain the lab answers."
      items={items}
    />
  );
}
