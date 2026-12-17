"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { HintsStep } from "@/content/types";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";

const pauseMs = 2000;

export function HintsStepView({ step, onContinue }: { step: HintsStep; onContinue: () => void }) {
  const [open, setOpen] = useState(-1);
  const [wait, setWait] = useState(false);
  const timer = useRef<number | null>(null);
  usePrimaryAction({ label: primaryLabel("hints"), onClick: onContinue });

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function showNext() {
    if (wait || open >= step.rungs.length - 1) return;
    setOpen(open + 1);
    setWait(true);
    timer.current = window.setTimeout(() => setWait(false), pauseMs);
  }

  const done = open >= step.rungs.length - 1;

  return (
    <StepFrame kind="hints" title={step.title} lede="Ask for one hint at a time. The next one waits a moment, so this one can be read.">
      <ol className="grid gap-2">
        {step.rungs.map((rung, index) => (
          <li key={rung.label} className={`rounded-2xl border px-4 py-3 ${index <= open ? "border-gold bg-gold-soft" : "border-line bg-paper-raised"}`}>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Hint {index + 1}</p>
            <p className="mt-1 font-semibold text-ink">{rung.label}</p>
            {index <= open ? <p className="mt-2 leading-relaxed text-ink">{rung.text}</p> : <p className="mt-1 text-sm text-ink-soft">Still closed</p>}
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button type="button" variant="quiet" disabled={wait || done} onClick={showNext}>
          {open < 0 ? "Show hint" : "Show the next hint"}
        </Button>
        {wait ? <p className="text-sm text-ink-soft">Read this hint first.</p> : null}
        {done ? <p className="text-sm text-ink-soft">That is the last hint.</p> : null}
      </div>
    </StepFrame>
  );
}
