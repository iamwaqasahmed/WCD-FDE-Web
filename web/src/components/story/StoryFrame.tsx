import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { storyMenu } from "@/components/nav/story-nav";
import type { StoryMovement } from "@/content/story";
import { StoryPane } from "./StoryPane";

export function StoryFrame({
  place,
  active,
  previous,
  next,
  children,
}: {
  place: string;
  active?: string;
  previous?: StoryMovement | null;
  next?: StoryMovement | null;
  children: ReactNode;
}) {
  return (
    <CourseFrame
      section="story"
      place={place}
      menu={storyMenu({ active, previous, next })}
      pane={<StoryPane active={active} />}
      paneLabel="Contents"
      paneRailLabel="Story"
      footer={<CourseFooter href="/story" label="Story" />}
    >
      {children}
    </CourseFrame>
  );
}
