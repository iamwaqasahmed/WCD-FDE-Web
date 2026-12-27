import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { topicsMenu } from "@/components/nav/topics-nav";
import type { TopicPage } from "@/content/topics";
import type { TopicCard } from "@/server/topics";
import { TopicsPane } from "./TopicsPane";

export function TopicsFrame({
  place,
  pages,
  active,
  previous,
  next,
  children,
}: {
  place: string;
  pages: TopicCard[];
  active?: string;
  previous?: TopicPage | null;
  next?: TopicPage | null;
  children: ReactNode;
}) {
  return (
    <CourseFrame
      section="topics"
      place={place}
      menu={topicsMenu({ pages, active, previous, next })}
      pane={<TopicsPane pages={pages} active={active} />}
      paneLabel="Contents"
      paneRailLabel="Topics"
      footer={<CourseFooter href="/topics" label="Topics" />}
    >
      {children}
    </CourseFrame>
  );
}
