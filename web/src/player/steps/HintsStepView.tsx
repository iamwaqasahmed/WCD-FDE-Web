"use client";

import { useState } from "react";
import type { HintsStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { StepFrame } from "../shell/StepFrame";

export function HintsStepView({ step, onContinue }: { step: HintsStep; onContinue: () => void }) {
  const [open, setOpen] = useState(0);

  return (
    <StepFrame
      kind="hints"
      title={step.title}
      lede="Open one rung at a time. None of them names a gold value."
      actions={
        <Button type="button" onClick={onContinue}>
          Continue
        </Button>
      }
    >
      <ol className="grid gap-2">
        {step.rungs.map((rung, index) => {
          const isOpen = open === index;
          return (
            <li
              key={rung.label}
              className={`rounded-2xl border bg-paper-raised transition-[border-color,box-shadow] duration-200 ${
                isOpen ? "border-gold/40 shadow-quiet" : "border-line"
              }`}
            >
              <button
                type="button"
                className="focus-ring flex w-full items-start justify-between gap-3 rounded-2xl px-4 py-3 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(index)}
              >
                <span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Rung {index + 1}</span>
                  <span className="mt-1 block font-semibold">{rung.label}</span>
                </span>
                <span className="text-sm text-ink-soft">{isOpen ? "Open" : "Closed"}</span>
              </button>
              {isOpen ? <p className="px-4 pb-4 leading-relaxed text-ink-soft">{rung.text}</p> : null}
            </li>
          );
        })}
      </ol>
    </StepFrame>
  );
}
