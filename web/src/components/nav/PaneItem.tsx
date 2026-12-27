import Link from "next/link";
import type { ReactNode } from "react";

export function PaneItem({
  href,
  current,
  disabled,
  mark,
  title,
  detail,
  onSelect,
}: {
  href?: string;
  current?: boolean;
  disabled?: boolean;
  mark?: ReactNode;
  title: string;
  detail?: string;
  onSelect?: () => void;
}) {
  const face = current
    ? "bg-pine-mist text-pine shadow-[inset_3px_0_0_var(--color-pine)]"
    : disabled
      ? "text-lock"
      : "text-ink hover:bg-paper-2";
  const className = `focus-ring flex min-h-10 w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left ${face}`;
  const body = (
    <>
      {mark ? <span className="mt-0.5 w-7 shrink-0 text-xs font-bold tabular-nums text-ink-soft">{mark}</span> : null}
      <span className="min-w-0">
        <span className={`block text-sm leading-snug ${current ? "font-semibold" : "font-medium"}`}>{title}</span>
        {detail ? <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{detail}</span> : null}
      </span>
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} aria-current={current ? "page" : undefined} className={className} onClick={onSelect}>
        {body}
      </Link>
    );
  }

  return (
    <button type="button" aria-current={current ? "page" : undefined} disabled={disabled} className={className} onClick={onSelect}>
      {body}
    </button>
  );
}

export function PaneGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-4 first:mt-0">
      <p className="px-2 text-[0.68rem] font-semibold tracking-[0.14em] text-gold uppercase">{label}</p>
      <div className="mt-1.5 grid gap-0.5">{children}</div>
    </div>
  );
}
