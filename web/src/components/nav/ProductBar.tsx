"use client";

import type { ReactNode } from "react";

export function ProductBar({
  place,
  tools,
  paneOpen,
  onOpenPane,
  onExpandPane,
}: {
  place: string;
  tools?: ReactNode;
  paneOpen?: boolean;
  onOpenPane?: () => void;
  onExpandPane?: () => void;
}) {
  const hasPane = Boolean(onOpenPane || onExpandPane);

  return (
    <div className="product-bar sticky top-[var(--site-bar)] z-20">
      <div className="flex h-[var(--product-bar)] items-center gap-2 px-3 md:px-5">
        {hasPane ? (
          <>
            <button
              type="button"
              className="focus-ring inline-flex min-h-11 shrink-0 items-center rounded-full border border-line bg-paper-raised px-3 text-sm font-semibold text-ink lg:hidden"
              onClick={onOpenPane}
            >
              Contents
            </button>
            {paneOpen ? null : (
              <button
                type="button"
                className="focus-ring hidden min-h-11 shrink-0 items-center rounded-full border border-line bg-paper-raised px-3 text-sm font-semibold text-ink lg:inline-flex"
                onClick={onExpandPane}
              >
                Contents
              </button>
            )}
          </>
        ) : null}
        <p className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{place}</p>
        {tools ? <div className="flex shrink-0 items-center gap-1.5">{tools}</div> : null}
      </div>
    </div>
  );
}
