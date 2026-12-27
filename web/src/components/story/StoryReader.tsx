"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { storyPath } from "@/content/story";
import type { BookProgress, StoryTheme, StoryTypeSize } from "@/server/book-progress";
import type { StoryPayload } from "@/server/story";
import { StoryBlocks } from "./StoryBlocks";
import { StoryDisclosure } from "./StoryDisclosure";
import { StoryMarkdown } from "./StoryMarkdown";

export function StoryReader({ page }: { page: StoryPayload }) {
  const [progress, setProgress] = useState<BookProgress | null>(null);
  const theme = progress?.theme ?? "paper";
  const typeSize = progress?.typeSize ?? "m";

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
          ? [...block.text.matchAll(/^##\s+(.+)$/gm)].map((match) => match[1]?.trim() ?? "")
          : [],
      ),
    [page.blocks],
  );

  return (
    <div className="story-shell min-h-screen" data-theme={theme} data-type={typeSize}>
      <SiteMenu current="story" />
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="hidden border-r border-line px-5 py-8 lg:block">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Live Before Ramadan</p>
          <nav className="mt-4 grid gap-2" aria-label="Story contents">
            <Link href="/story" className="text-sm text-ink-soft hover:text-ink">
              Opening
            </Link>
            {contents.map((label) => (
              <a key={label} href={`#${slugify(label)}`} className="text-sm text-pine hover:underline">
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <main className="min-w-0">
          <header className="mx-auto max-w-3xl px-6 pt-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Live Before Ramadan</p>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{page.movement.title}</h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <ThemeButton current={theme} value="paper" onPick={(value) => save({ theme: value })} />
              <ThemeButton current={theme} value="sepia" onPick={(value) => save({ theme: value })} />
              <ThemeButton current={theme} value="night" onPick={(value) => save({ theme: value })} />
              <TypeButton current={typeSize} value="s" onPick={(value) => save({ typeSize: value })} />
              <TypeButton current={typeSize} value="m" onPick={(value) => save({ typeSize: value })} />
              <TypeButton current={typeSize} value="l" onPick={(value) => save({ typeSize: value })} />
            </div>
            {page.recap ? <p className="story-recap mt-6">{page.recap}</p> : null}
          </header>
          <article className="story-read mx-auto max-w-3xl px-6 py-8">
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
            <div className="mt-10 flex flex-wrap gap-2">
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
                <ButtonLink href="/story">The engagement</ButtonLink>
              )}
            </div>
          </article>
        </main>
      </div>
      <CourseFooter href="/story" label="Story" />
    </div>
  );
}

function ThemeButton({
  current,
  value,
  onPick,
}: {
  current: StoryTheme;
  value: StoryTheme;
  onPick: (value: StoryTheme) => void;
}) {
  return (
    <button
      type="button"
      className={`focus-ring rounded-full border px-3 py-1 text-sm ${
        current === value ? "border-pine bg-pine-mist" : "border-line"
      }`}
      onClick={() => onPick(value)}
    >
      {value}
    </button>
  );
}

function TypeButton({
  current,
  value,
  onPick,
}: {
  current: StoryTypeSize;
  value: StoryTypeSize;
  onPick: (value: StoryTypeSize) => void;
}) {
  return (
    <button
      type="button"
      className={`focus-ring rounded-full border px-3 py-1 text-sm ${
        current === value ? "border-pine bg-pine-mist" : "border-line"
      }`}
      onClick={() => onPick(value)}
    >
      {value === "s" ? "Smaller" : value === "l" ? "Larger" : "Type"}
    </button>
  );
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
