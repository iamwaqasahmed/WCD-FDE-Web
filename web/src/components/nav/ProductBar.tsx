"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { ProductNavItem } from "./nav-types";

export function ProductBar({
  label,
  items,
  tools,
  onOpenPane,
}: {
  label: string;
  items: ProductNavItem[];
  tools?: ReactNode;
  onOpenPane?: () => void;
}) {
  const scroller = useRef<HTMLElement>(null);
  const currentId = items.find((item) => item.current)?.id;

  useEffect(() => {
    const current = scroller.current?.querySelector('[aria-current="page"]');
    if (current instanceof HTMLElement) current.scrollIntoView({ inline: "center", block: "nearest" });
  }, [currentId]);

  return (
    <div className="product-bar sticky top-[var(--site-bar)] z-20">
      <div className="flex h-[var(--product-bar)] items-center gap-2 px-3 md:px-5">
        {onOpenPane ? (
          <button
            type="button"
            className="focus-ring inline-flex min-h-9 shrink-0 items-center rounded-full border border-line bg-paper-raised px-3 text-sm font-semibold text-ink lg:hidden"
            onClick={onOpenPane}
          >
            Contents
          </button>
        ) : null}
        <nav
          ref={scroller}
          className="product-bar-scroller flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto"
          aria-label={label}
        >
          {items.map((item) => (
            <ProductBarItem key={item.id} item={item} />
          ))}
        </nav>
        {tools ? <div className="flex shrink-0 items-center gap-1.5">{tools}</div> : null}
      </div>
    </div>
  );
}

function ProductBarItem({ item }: { item: ProductNavItem }) {
  const face = item.current
    ? "bg-pine text-on-pine"
    : "text-ink-soft hover:bg-paper-2 hover:text-ink";
  const className = `focus-ring inline-flex min-h-8 shrink-0 items-center rounded-full px-2.5 text-sm font-semibold whitespace-nowrap ${face}`;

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
