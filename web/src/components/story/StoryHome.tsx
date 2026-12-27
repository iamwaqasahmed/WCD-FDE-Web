"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { PageIntro } from "@/components/read/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/content/products";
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
      place="Story"
      pane={<StoryPane />}
      paneLabel="Contents"
      paneRailLabel="Story"
      footer={<CourseFooter href="/story" label="Story" />}
    >
      <main className="read-page pb-16">
        <PageIntro
          kicker="Story"
          title={home.title}
          dek={home.subtitle}
          meta={products.story.time}
        />
        <p className="mt-3 text-ink-soft">{products.story.limit}</p>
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
        <section className="mt-12">
          <h2 className="serif text-2xl text-ink">Twelve sittings</h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {home.movements.map((movement, index) => (
              <li key={movement.slug} className="py-4">
                <Link href={storyPath(movement.slug)} className="focus-ring font-semibold text-pine hover:underline">
                  {String(index + 1).padStart(2, "0")} · {movement.title}
                </Link>
                <p className="mt-1 text-sm text-ink-soft">{movement.line}</p>
              </li>
            ))}
          </ol>
        </section>
        <div className="story-prose mt-12">
          <StoryMarkdown text={home.opening} />
        </div>
      </main>
    </CourseFrame>
  );
}
