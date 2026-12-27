"use client";

import { useEffect, useMemo, useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseFrame } from "@/components/nav/CourseFrame";
import { OnThisPage } from "@/components/read/OnThisPage";
import { ButtonLink } from "@/components/ui/Button";
import { storyMovements, storyPath } from "@/content/story";
import type { BookProgress } from "@/server/book-progress";
import type { StoryPayload } from "@/server/story";
import { StoryBlocks } from "./StoryBlocks";
import { StoryDisclosure } from "./StoryDisclosure";
import { StoryMarkdown } from "./StoryMarkdown";
import { StoryPane } from "./StoryPane";
import { StoryReadingTools } from "./StoryReadingTools";

export function StoryReader({ page }: { page: StoryPayload }) {
  const [progress, setProgress] = useState<BookProgress | null>(null);
  const theme = progress?.theme ?? "paper";
  const typeSize = progress?.typeSize ?? "m";
  const index = storyMovements.findIndex((item) => item.slug === page.movement.slug);
  const sitting = index >= 0 ? index + 1 : 1;

  useEffect(() => {
    void fetch("/api/book-progress")
      .then((response) => response.json())
      .then((data: BookProgress) => {
        setProgress(data);
        if (data.lastSlug === page.movement.slug && data.lastHeading) {
          document.getElementById(data.lastHeading)?.scrollIntoView();
        }
      })
      .catch(() => setProgress(null));
    void fetch("/api/book-progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug: page.movement.slug }),
    });
  }, [page.movement.slug]);

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll(".story-read h2[id]"));
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        const id = visible?.target.id;
        if (!id) return;
        void fetch("/api/book-progress", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ slug: page.movement.slug, heading: id }),
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [page.movement.slug, page.blocks]);

  const choices = progress?.choices ?? {};

  function save(patch: Record<string, unknown>) {
    void fetch("/api/book-progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug: page.movement.slug, ...patch }),
    })
      .then((response) => response.json())
      .then((data: BookProgress) => setProgress(data));
  }

  const contents = useMemo(
    () =>
      page.blocks.flatMap((block) =>
        block.kind === "prose"
          ? [...block.text.matchAll(/^##\s+(.+)$/gm)].map((match) => {
              const label = match[1]?.trim() ?? "";
              return { id: slugify(label), label };
            })
          : [],
      ),
    [page.blocks],
  );

  return (
    <CourseFrame
      section="story"
      place={`Story · Sitting ${String(sitting).padStart(2, "0")} of 12`}
      pane={<StoryPane active={page.movement.slug} />}
      paneLabel="Contents"
      paneRailLabel="Story"
      footer={<CourseFooter href="/story" label="Story" />}
    >
      <div className="story-shell min-h-full" data-theme={theme} data-type={typeSize}>
        <main className="read-page pb-16">
          <header className="read-intro">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              Live Before Ramadan · Sitting {String(sitting).padStart(2, "0")} of 12
            </p>
            <h1 className="serif mt-2 text-[1.85rem] leading-tight text-ink sm:text-4xl">{page.movement.title}</h1>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{page.movement.line}</p>
            <p className="mt-2 text-sm text-ink-soft">A sitting is 12 to 20 minutes.</p>
            <StoryReadingTools
              theme={theme}
              typeSize={typeSize}
              onTheme={(value) => save({ theme: value })}
              onTypeSize={(value) => save({ typeSize: value })}
            />
            {page.recap ? <p className="story-recap mt-6">{page.recap}</p> : null}
            <OnThisPage headings={contents} />
          </header>
          <article className="story-read py-8">
            <StoryBlocks
              blocks={page.blocks}
              page={page}
              choices={choices}
              onChoose={(choiceId, option) => save({ choiceId, option })}
            />
            {page.notebook ? (
              <StoryDisclosure label="Rania’s notebook">
                <StoryMarkdown text={page.notebook} />
              </StoryDisclosure>
            ) : null}
            <div className="mt-10 flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap">
              {page.previous ? (
                <ButtonLink href={storyPath(page.previous.slug)} variant="quiet">
                  {page.previous.title}
                </ButtonLink>
              ) : (
                <ButtonLink href="/story" variant="quiet">
                  Opening
                </ButtonLink>
              )}
              {page.next ? (
                <ButtonLink href={storyPath(page.next.slug)}>{page.next.title}</ButtonLink>
              ) : (
                <ButtonLink href="/story">Back to the opening</ButtonLink>
              )}
            </div>
          </article>
        </main>
      </div>
    </CourseFrame>
  );
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
