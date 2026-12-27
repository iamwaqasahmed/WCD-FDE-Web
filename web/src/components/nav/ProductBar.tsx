"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { ProductNavItem } from "./nav-types";

export function ProductBar({
  label,
  items,
  secondary,
  secondaryLabel,
  tools,
  paneOpen,
  onOpenPane,
  onExpandPane,
}: {
  label: string;
  items: ProductNavItem[];
  secondary?: ProductNavItem[];
  secondaryLabel?: string;
  tools?: ReactNode;
  paneOpen?: boolean;
  onOpenPane?: () => void;
  onExpandPane?: () => void;
}) {
  const hasPane = Boolean(onOpenPane || onExpandPane);
  const hasSecondary = Boolean(secondary?.length);

  return (
    <div className="product-bar sticky top-[var(--site-bar)] z-20">
      <div className="flex h-[var(--product-bar)] items-center gap-2 px-3 md:px-5">
        {hasPane ? (
          <>
            <button
              type="button"
              className="focus-ring inline-flex min-h-9 shrink-0 items-center rounded-full border border-line bg-paper-raised px-3 text-sm font-semibold text-ink lg:hidden"
              onClick={onOpenPane}
            >
              Contents
            </button>
            {paneOpen ? null : (
              <button
                type="button"
                className="focus-ring hidden min-h-9 shrink-0 items-center rounded-full border border-line bg-paper-raised px-3 text-sm font-semibold text-ink lg:inline-flex"
                onClick={onExpandPane}
              >
                Outline
              </button>
            )}
          </>
        ) : null}
        <BarScroller label={label} items={items} />
        {tools ? <div className="flex shrink-0 items-center gap-1.5">{tools}</div> : null}
      </div>
      {hasSecondary ? (
        <div className="flex h-[var(--product-sub)] items-center border-t border-line px-3 md:px-5">
          <BarScroller label={secondaryLabel ?? `${label} detail`} items={secondary ?? []} quiet />
        </div>
      ) : null}
    </div>
  );
}

function BarScroller({
  label,
  items,
  quiet = false,
}: {
  label: string;
  items: ProductNavItem[];
  quiet?: boolean;
}) {
  const scroller = useRef<HTMLElement>(null);
  const currentId = items.find((item) => item.current)?.id;

  useEffect(() => {
    const current = scroller.current?.querySelector('[aria-current="page"]');
    if (current instanceof HTMLElement) current.scrollIntoView({ inline: "center", block: "nearest" });
  }, [currentId]);

  return (
    <nav
      ref={scroller}
      className="product-bar-scroller flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto"
      aria-label={label}
    >
      {items.map((item) => (
        <span key={item.id} className="flex shrink-0 items-center">
          {item.splitBefore ? <span className="mx-1.5 h-4 w-px bg-line" aria-hidden /> : null}
          <ProductBarItem item={item} quiet={quiet} />
        </span>
      ))}
    </nav>
  );
}

function ProductBarItem({ item, quiet }: { item: ProductNavItem; quiet: boolean }) {
  const face = item.current
    ? "bg-pine text-on-pine"
    : item.disabled
      ? "text-lock"
      : quiet
        ? "text-ink-soft hover:bg-paper-2 hover:text-ink"
        : "text-ink-soft hover:bg-paper-2 hover:text-ink";
  const className = `focus-ring inline-flex min-h-8 shrink-0 items-center rounded-full px-2.5 text-sm font-semibold whitespace-nowrap ${face}`;

  if (item.disabled) {
    return (
      <span className={className} title={`${item.label}, locked`}>
        {item.label}
        <span className="sr-only">, locked</span>
      </span>
    );
  }

  if (item.href) {
    return (
      <Link href={item.href} aria-current={item.current ? "page" : undefined} className={className}>
        {item.label}
      </Link>
    );
  }

  return (
    <button type="button" aria-current={item.current ? "page" : undefined} className={className} onClick={item.onSelect}>
      {item.label}
    </button>
  );
}
