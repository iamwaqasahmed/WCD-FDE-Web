"use client";

import { useState } from "react";
import type { HintsStep } from "@/content/types";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";

const NUDGE = "This nudge does not name a gold value.";

export function HintsStepView({ step, onContinue }: { step: HintsStep; onContinue: () => void }) {
  const [open, setOpen] = useState(-1);
  usePrimaryAction({ label: primaryLabel("hints"), onClick: onContinue });

  return (
    <StepFrame kind="hints" title={step.title} lede="Open one rung at a time. None of them names a gold value.">
      <ol className="grid gap-2">
        {step.rungs.map((rung, index) => (
          <HintRung
            key={rung.label}
            number={index + 1}
            label={rung.label}
            text={rung.text}
            open={open === index}
            onToggle={() => setOpen(open === index ? -1 : index)}
          />
        ))}
      </ol>
    </StepFrame>
  );
}

function HintRung({
  number,
  label,
  text,
  open,
  onToggle,
}: {
  number: number;
  label: string;
  text: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <li
      className={`rounded-2xl border ${
        open ? "border-gold bg-gold-soft" : "border-line bg-paper-raised"
      }`}
    >
      <button
        type="button"
        className="focus-ring flex w-full items-start justify-between gap-3 rounded-2xl px-4 py-3 text-left"
        aria-expanded={open}
        aria-label={`Rung ${number}, ${label}, ${open ? "open" : "closed"}`}
        onClick={onToggle}
      >
        <span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Rung {number}</span>
          <span className="mt-1 block font-semibold text-ink">{label}</span>
        </span>
        <span className="text-sm text-ink-soft">{open ? "Open" : "Closed"}</span>
      </button>
      {open ? (
        <div className="px-4 pb-4 text-ink">
          <p>{NUDGE}</p>
          <p className="mt-2 leading-relaxed">{text}</p>
        </div>
      ) : null}
    </li>
  );
}
