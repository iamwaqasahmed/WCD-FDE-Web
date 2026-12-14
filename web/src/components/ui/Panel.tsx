import type { ReactNode } from "react";

export function Panel({ className = "", children }: { className?: string; children: ReactNode }) {
  return <section className={`rounded-2xl border border-line bg-paper-raised shadow-quiet ${className}`}>{children}</section>;
}
