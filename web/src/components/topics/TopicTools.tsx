"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { topicSkimSections } from "@/content/library-paths";

export function TopicTools({
  slug,
  headings,
}: {
  slug: string;
  headings: { id: string; label: string; n: number | null }[];
}) {
  useEffect(() => {
    void fetch("/api/library-progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug }),
    });
  }, [slug]);

  const skim = topicSkimSections
    .map((item) => headings.find((heading) => heading.n === item.n))
    .filter((item): item is { id: string; label: string; n: number | null } => Boolean(item));

  return (
    <div className="mt-5 grid gap-4">
      {skim.length > 0 ? (
        <nav aria-label="Skim this topic" className="flex flex-wrap gap-2">
          {skim.map((heading) => (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              className="focus-ring rounded-full border border-line bg-paper-raised px-3 py-1.5 text-sm font-semibold text-pine"
            >
              {heading.label}
            </a>
          ))}
        </nav>
      ) : null}
      <Button
        type="button"
        variant="quiet"
        onClick={() =>
          void fetch("/api/library-progress", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ slug, studied: true }),
          })
        }
      >
        Mark topic studied
      </Button>
    </div>
  );
}
