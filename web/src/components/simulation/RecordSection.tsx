import type { ReactNode } from "react";

export function RecordSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="min-w-0 border-t border-line pt-12">
      <h2 id={id} className="serif scroll-mt-32 max-w-3xl text-3xl leading-tight text-ink">
        {title}
      </h2>
      <div className="mt-5 grid gap-4 leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

export function RecordText({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl">{children}</p>;
}

export function RecordSubhead({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="serif scroll-mt-32 max-w-3xl pt-2 text-2xl text-ink">
      {children}
    </h3>
  );
}
