"use client";

import { useEffect, useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { storyNavItems } from "@/components/nav/story-nav";
import { ButtonLink } from "@/components/ui/Button";
import { storyPath, storyStartSlug } from "@/content/story";
import type { StoryHomePayload } from "@/server/story";
import type { BookProgress } from "@/server/book-progress";
import { StoryMarkdown } from "./StoryMarkdown";
import { StoryPane } from "./StoryPane";

export function StoryHome({ home }: { home: StoryHomePayload }) {
  const [progress, setProgress] = useState<BookProgress | null>(null);

  useEffect(() => {
    void fetch("/api/book-progress")
      .then((response) => response.json())
      .then((data: BookProgress) => setProgress(data))
      .catch(() => setProgress(null));
  }, []);

  const continueSlug = progress?.lastSlug && home.movements.some((item) => item.slug === progress.lastSlug)
    ? progress.lastSlug
    : null;

  return (
    <CourseFrame
      section="story"
      productLabel="Story"
      items={storyNavItems()}
      pane={<StoryPane />}
      paneLabel="Live Before Ramadan"
      paneRailLabel="Story"
      footer={<CourseFooter href="/story" label="Story" />}
    >
      <main className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Story</p>
        <h1 className="serif mt-2 text-4xl leading-tight text-ink sm:text-5xl">{home.title}</h1>
        <p className="mt-3 text-lg text-ink-soft">{home.subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {continueSlug ? (
            <ButtonLink href={storyPath(continueSlug)}>Continue reading</ButtonLink>
          ) : (
            <ButtonLink href={storyPath(storyStartSlug)}>Begin</ButtonLink>
          )}
          {continueSlug ? (
            <ButtonLink href={storyPath(storyStartSlug)} variant="quiet">
              Start from the beginning
            </ButtonLink>
          ) : null}
        </div>
        <div className="mt-10">
          <StoryMarkdown text={home.opening} />
        </div>
      </main>
    </CourseFrame>
  );
}
