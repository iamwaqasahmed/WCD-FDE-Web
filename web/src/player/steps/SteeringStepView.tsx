"use client";

import { useState } from "react";
import type { SteeringStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";

export function SteeringStepView({
  lessonId,
  step,
  checksAvailable,
  onContinue,
}: {
  lessonId: string;
  step: SteeringStep;
  checksAvailable: boolean;
  onContinue: () => void;
}) {
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function show() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/steering", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId }),
    });
    const body = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(body.error ?? "Could not open the steering page.");
      return;
    }
    setOutput(body.output ?? "");
  }

  usePrimaryAction({
    label: primaryLabel("steering"),
    disabled: checksAvailable ? !output : false,
    onClick: onContinue,
  });

  return (
    <StepFrame kind="steering" title={step.title} lede={step.blurb}>
      <Button type="button" disabled={busy || !checksAvailable} onClick={show}>
        {busy ? "Opening…" : "Show the public questions"}
      </Button>
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      {output ? <Panel className="mono mt-4 p-4 text-sm leading-relaxed whitespace-pre-wrap">{output}</Panel> : null}
    </StepFrame>
  );
}
