"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export function ChapterTools({
  slug,
  mode,
  headings,
  lessonId,
  canSimulate,
}: {
  slug: string;
  mode: "core" | "full";
  headings: { id: string; label: string }[];
  lessonId?: string;
  canSimulate: boolean;
}) {
  useEffect(() => {
    void fetch("/api/book-progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug, mode }),
    });
  }, [slug, mode]);

  return (
    <div className="mt-5 grid gap-4">
      <div className="flex flex-wrap gap-2">
        <ButtonLink href={`/lectures/${slug}?mode=core`} variant={mode === "core" ? "primary" : "quiet"}>
          Core read
        </ButtonLink>
        <ButtonLink href={`/lectures/${slug}?mode=full`} variant={mode === "full" ? "primary" : "quiet"}>
          Full chapter
        </ButtonLink>
        {lessonId && canSimulate ? (
          <ButtonLink href={`/lessons/${lessonId}`} variant="quiet">
            Optional simulation morning
          </ButtonLink>
        ) : null}
        <Button
          type="button"
          variant="quiet"
          onClick={() =>
            void fetch("/api/book-progress", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ slug, mode, complete: true }),
            })
          }
        >
          Mark chapter read
        </Button>
      </div>
      {headings.length > 0 ? (
        <nav aria-label="Chapter contents" className="rounded-xl border border-line bg-paper-raised px-4 py-3">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">In this chapter</p>
          <ol className="mt-2 grid gap-1">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="text-sm text-pine hover:underline">
                  {heading.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
    </div>
  );
}
