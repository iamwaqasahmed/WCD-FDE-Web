"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { storyPath, storyStartSlug } from "@/content/story";
import type { StoryHomePayload } from "@/server/story";
import type { BookProgress } from "@/server/book-progress";
import { StoryMarkdown } from "./StoryMarkdown";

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
    <div className="story-shell min-h-screen" data-theme="paper">
      <SiteMenu current="story" />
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
        <nav className="mt-12" aria-label="Story contents">
          <h2 className="serif text-2xl text-ink">The engagement</h2>
          <ol className="mt-4 grid gap-2">
            {home.movements.map((movement) => (
              <li key={movement.slug}>
                <Link
                  href={storyPath(movement.slug)}
                  className="focus-ring block rounded-xl border border-line bg-paper-raised px-4 py-3 hover:border-pine/30"
                >
                  <span className="block font-semibold text-ink">{movement.title}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{movement.line}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </main>
      <CourseFooter href="/story" label="Story" />
    </div>
  );
}
