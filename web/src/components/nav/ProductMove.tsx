import Link from "next/link";
import type { ProductMove as Move } from "./nav-types";

export function ProductMoves({ back, forward }: { back?: Move; forward?: Move }) {
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <MoveButton dir="back" move={back} />
      <MoveButton dir="forward" move={forward} />
    </div>
  );
}

function MoveButton({ dir, move }: { dir: "back" | "forward"; move?: Move }) {
  const label = dir === "back" ? "Back" : "Forward";
  const title = move?.label ?? label;
  const className =
    "focus-ring inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-paper-2 disabled:text-lock disabled:hover:bg-transparent";

  if (!move || move.disabled || (!move.href && !move.onSelect)) {
    return (
      <button type="button" className={className} disabled aria-label={label} title={title}>
        <Chevron dir={dir} />
      </button>
    );
  }

  if (move.href) {
    return (
      <Link href={move.href} className={className} aria-label={title} title={title}>
        <Chevron dir={dir} />
      </Link>
    );
  }

  return (
    <button type="button" className={className} aria-label={title} title={title} onClick={move.onSelect}>
      <Chevron dir={dir} />
    </button>
  );
}

function Chevron({ dir }: { dir: "back" | "forward" }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
      <path
        d={dir === "back" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
