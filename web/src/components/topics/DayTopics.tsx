import Link from "next/link";
import { findTopic, topicPath } from "@/content/topics";
import { topicsForLesson } from "@/content/topic-days";

export function DayTopics({ lessonId }: { lessonId: string }) {
  const slugs = topicsForLesson(lessonId);
  if (!slugs.length) return null;
  return (
    <section className="mt-4 rounded-xl border border-line bg-paper-raised px-4 py-3">
      <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Open these topics</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {slugs.map((slug) => {
          const topic = findTopic(slug);
          if (!topic) return null;
          return (
            <li key={slug}>
              <Link
                href={topicPath(slug)}
                className="focus-ring inline-flex min-h-9 items-center rounded-full bg-pine-mist px-3 text-sm font-semibold text-pine"
              >
                {topic.id} {topic.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
