"use client";

import { useEffect, useRef } from "react";
import type { ProductMenu } from "./nav-types";
import { ProductBarItem } from "./ProductBarItem";
import { ProductMoves } from "./ProductMove";

export function ProductSub({ menu }: { menu: ProductMenu }) {
  const scroller = useRef<HTMLElement>(null);
  const currentId = menu.items.find((item) => item.current)?.id;

  useEffect(() => {
    const current = scroller.current?.querySelector('[aria-current="page"]');
    if (current instanceof HTMLElement) current.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [currentId]);

  return (
    <div className="flex h-[var(--product-sub)] items-center gap-1 border-t border-line px-2 md:px-4">
      <ProductMoves back={menu.back} forward={menu.forward} />
      {menu.items.length ? (
        <nav
          ref={scroller}
          className="product-bar-scroller flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto"
          aria-label={menu.label}
        >
          {menu.items.map((item) => (
            <span key={item.id} className="flex shrink-0 items-center">
              {item.splitBefore ? <span className="mx-1.5 h-4 w-px bg-line" aria-hidden /> : null}
              <ProductBarItem item={item} />
            </span>
          ))}
        </nav>
      ) : (
        <p className="min-w-0 flex-1 truncate px-2 text-sm font-semibold text-ink-soft">{menu.caption ?? menu.label}</p>
      )}
    </div>
  );
}
