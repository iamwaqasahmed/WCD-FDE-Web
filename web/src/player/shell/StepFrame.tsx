import type { ReactNode } from "react";
import type { Step } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { kindLabel } from "./step-meta";

export function StepFrame({
  kind,
  title,
  lede,
  eyebrow,
  stepNumber,
  stepCount,
  children,
  actions,
}: {
  kind: Step["kind"];
  title: string;
  lede?: string;
  eyebrow?: string;
  stepNumber?: number;
  stepCount?: number;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="w-full min-w-0">
      <header className="border-b border-line pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="inline-flex rounded-full bg-pine px-2.5 py-1 text-xs font-semibold text-paper">{kindLabel(kind)}</p>
          {stepNumber && stepCount ? (
            <p className="text-xs font-medium text-ink-soft tabular-nums">
              Step {stepNumber} of {stepCount}
            </p>
          ) : null}
        </div>
        {eyebrow ? (
          <div className="mt-3">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        ) : null}
        <h2
          id="step-heading"
          tabIndex={-1}
          className={`serif text-3xl leading-tight text-ink outline-none sm:text-[2rem] ${eyebrow ? "mt-2" : "mt-3"}`}
        >
          {title}
        </h2>
        {lede ? <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">{lede}</p> : null}
      </header>
      <div className="mt-6">{children}</div>
      {actions ? <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">{actions}</div> : null}
    </section>
  );
}