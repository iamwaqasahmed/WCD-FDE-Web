"use client";

import { useEffect, useState } from "react";

export function OnThisPage({
  headings,
}: {
  headings: { id: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setOpen(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  if (headings.length < 3) return null;

  return (
    <nav className="on-this-page mt-6" aria-label="On this page">
      <details
        className="on-this-page-fold"
        open={open}
        onToggle={(event) => setOpen(event.currentTarget.open)}
      >
        <summary className="focus-ring flex min-h-11 cursor-pointer list-none items-center justify-between gap-3">
          <span className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">On this page</span>
          <span className="text-sm text-ink-soft">{headings.length} sections</span>
        </summary>
        <ol className="mt-1 grid gap-1 pb-1">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a href={`#${heading.id}`} className="focus-ring inline-flex min-h-11 items-center text-sm font-medium text-pine hover:underline">
                {heading.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
