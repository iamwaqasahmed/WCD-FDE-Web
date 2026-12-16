"use client";

import { useEffect, useState } from "react";
import type { FormStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";
import { WriteStatus } from "./WriteStatus";

function saveLabel(heading: string): string {
  const name = heading.charAt(0).toLowerCase() + heading.slice(1);
  return `Save ${name}`;
}

export function FormStepView({
  lessonId,
  step,
  onContinue,
}: {
  lessonId: string;
  step: FormStep;
  onContinue: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/work?lessonId=${lessonId}&file=${encodeURIComponent(step.file)}`)
      .then((response) => response.json())
      .then((body: { text?: string }) => {
        const next: Record<string, string> = {};
        for (const field of step.fields) {
          const match = (body.text ?? "").match(new RegExp(`^- ${field.key}:\\s*(.*)$`, "m"));
          next[field.key] = match?.[1]?.trim() ?? "";
        }
        setValues(next);
      })
      .catch(() => setValues({}));
  }, [lessonId, step.file, step.fields]);

  const ready = step.fields.every((field) => (values[field.key] ?? "").trim());

  async function save() {
    const lines = step.fields.map((field) => `- ${field.key}: ${(values[field.key] ?? "").trim()}`);
    const content = `# ${step.heading}\n\nFill every field. A blank field is not a request.\n\n${lines.join("\n")}\n`;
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
    setError("");
  }

  usePrimaryAction({
    label: primaryLabel("form"),
    disabled: !saved || !ready,
    onClick: onContinue,
  });

  return (
    <StepFrame
      kind="form"
      title={step.title}
      lede="Each value stays on the same line as its label. The checker treats an empty value as a missing field."
      actions={
        <Button type="button" variant={saved ? "quiet" : "primary"} disabled={!ready} onClick={save}>
          {saveLabel(step.heading)}
        </Button>
      }
    >
      <Panel className="grid gap-5 p-5">
        {step.fields.map((field) => (
          <label key={field.key} className="grid gap-1">
            <span className="font-semibold">{field.label}</span>
            <span className="text-sm text-ink-soft">{field.help}</span>
            <TextInput
              value={values[field.key] ?? ""}
              onChange={(event) => {
                setValues((current) => ({ ...current, [field.key]: event.target.value }));
                setSaved(false);
                setError("");
              }}
            />
          </label>
        ))}
      </Panel>
      <WriteStatus error={error} saved={saved} />
    </StepFrame>
  );
}
