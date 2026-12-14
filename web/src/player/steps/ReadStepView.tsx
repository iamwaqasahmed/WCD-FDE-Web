"use client";

import { useEffect, useState } from "react";
import type { ReadStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { sliceChapter } from "../chapter";
import { MarkdownView } from "../MarkdownView";
import { StepFrame } from "../shell/StepFrame";

export function ReadStepView({ step, onContinue }: { step: ReadStep; onContinue: () => void }) {
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setText(null);
    setError("");
    fetch(`/api/files?path=${encodeURIComponent(step.path)}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "Could not open this chapter.");
        return body.text as string;
      })
      .then((body) => {
        if (alive) setText(sliceChapter(body, step.part));
      })
      .catch((reason: Error) => {
        if (alive) setError(reason.message);
      });
    return () => {
      alive = false;
    };
  }, [step.path, step.part]);

  return (
    <StepFrame
      kind="read"
      title={step.title}
      actions={
        <Button type="button" onClick={onContinue}>
          Continue
        </Button>
      }
    >
      {error ? (
        <p className="text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      {text === null && !error ? (
        <div className="grid gap-3">
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ) : null}
      {text ? <MarkdownView text={text} from={step.path} /> : null}
    </StepFrame>
  );
}
