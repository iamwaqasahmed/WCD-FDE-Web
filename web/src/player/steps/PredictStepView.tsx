"use client";

import { useEffect, useState } from "react";
import type { PredictStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/Field";
import { SavedMark } from "@/components/ui/SavedMark";
import { StepFrame } from "../shell/StepFrame";

export function PredictStepView({
  lessonId,
  step,
  onContinue,
}: {
  lessonId: string;
  step: PredictStep;
  onContinue: () => void;
}) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/work?lessonId=${lessonId}&file=${encodeURIComponent(step.file)}`)
      .then((response) => response.json())
      .then((body: { text?: string }) => {
        const existing = body.text ?? "";
        const match = existing.match(/# Prediction\s*([\s\S]*)/);
        const next = (match?.[1] ?? existing).trim();
        setText(next);
        if (next) setSaved(true);
      })
      .catch(() => setText(""));
  }, [lessonId, step.file]);

  async function save() {
    setError("");
    const content = `# Prediction\n\n${text.trim()}\n`;
    const response = await fetch("/api/work", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, file: step.file, content }),
    });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not save.");
      setSaved(false);
      return;
    }
    setSaved(true);
  }

  return (
    <StepFrame
      kind="predict"
      title={step.title}
      actions={
        <>
          <Button type="button" variant={saved ? "quiet" : "primary"} disabled={!text.trim()} onClick={save}>
            Save prediction
          </Button>
          <Button type="button" variant={saved ? "primary" : "quiet"} disabled={!saved || !text.trim()} onClick={onContinue}>
            Continue
          </Button>
          <SavedMark show={saved} />
        </>
      }
    >
      <blockquote className="pull">{step.prompt}</blockquote>
      <p className="mt-3 text-sm text-ink-soft">The checker requires the file. It does not grade the wording.</p>
      <TextArea
        className="mt-4 min-h-40"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSaved(false);
        }}
      />
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
    </StepFrame>
  );
}
