import type { ReactNode } from "react";

export function PageIntro({
  kicker,
  title,
  dek,
  meta,
  children,
}: {
  kicker: string;
  title: string;
  dek?: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <header className="read-intro">
      <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{kicker}</p>
      <h1 className="serif mt-2 text-[1.85rem] leading-tight text-ink sm:text-4xl">{title}</h1>
      {dek ? <p className="mt-3 text-lg leading-relaxed text-ink-soft">{dek}</p> : null}
      {meta ? <p className="mt-2 text-sm text-ink-soft">{meta}</p> : null}
      {children}
    </header>
  );
}
