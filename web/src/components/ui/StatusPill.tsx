import type { ReactNode } from "react";

const tones = {
  pine: "bg-pine-mist text-pine",
  gold: "bg-gold-soft text-gold",
  clay: "bg-clay-soft text-clay",
  lock: "bg-lock-wash text-lock",
  quiet: "text-ink-soft",
};

export function StatusPill({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}
