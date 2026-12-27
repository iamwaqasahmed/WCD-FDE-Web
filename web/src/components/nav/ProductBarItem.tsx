import Link from "next/link";
import type { ProductNavItem } from "./nav-types";

export function ProductBarItem({ item }: { item: ProductNavItem }) {
  const face = item.current
    ? "bg-pine text-on-pine"
    : item.disabled
      ? "text-lock"
      : "text-ink-soft hover:bg-paper-2 hover:text-ink";
  const className = `focus-ring inline-flex min-h-11 shrink-0 items-center rounded-full px-2.5 text-sm font-semibold whitespace-nowrap ${face}`;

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
