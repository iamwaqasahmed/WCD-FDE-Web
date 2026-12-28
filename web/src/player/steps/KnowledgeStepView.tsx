"use client";

import { useEffect, useState } from "react";
import type { KnowledgeStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextArea, TextInput } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";
import { WriteStatus } from "./WriteStatus";

const ZONES = ["zone-hospital", "zone-private", "zone-public"] as const;

function parseAnswers(text: string): { answers: string[]; zones: Record<string, string> } {
  const answers = [1, 2].map((number) => {
    const match = text.match(new RegExp(`^${number}\\.\\s*(.*)$`, "m"));
    return match?.[1]?.trim() ?? "";
  });
  const zones: Record<string, string> = {};
  for (const zone of ZONES) {
    const match = text.match(new RegExp(`^\\| ${zone} \\|\\s*(.*)\\|$`, "m"));
    zones[zone] = match?.[1]?.trim() ?? "";
  }
  return { answers, zones };
}

export function KnowledgeStepView({
  lessonId,
  step,
  onContinue,
}: {
  lessonId: string;
  step: KnowledgeStep;
  onContinue: () => void;
}) {
  const [answers, setAnswers] = useState(["", ""]);
  const [zones, setZones] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/work?lessonId=${lessonId}&file=knowledge.md`)
      .then((response) => response.json())
      .then((body: { text?: string }) => {
        const parsed = parseAnswers(body.text ?? "");
        setAnswers(parsed.answers);
        setZones(parsed.zones);
      })
      .catch(() => undefined);
  }, [lessonId]);

  const ready = answers.every((answer) => answer.trim()) && (!step.zones || ZONES.every((zone) => (zones[zone] ?? "").trim()));

  async function save() {
    const zoneTable = step.zones
      ? `\n## Zones\n\n| Zone | What sits there |\n| --- | --- |\n${ZONES.map((zone) => `| ${zone} | ${zones[zone]?.trim() ?? ""} |`).join("\n")}\n`
      : "";
    const content = `# Knowledge\n\n1. ${answers[0].trim()}\n\n2. ${answers[1].trim()}\n${zoneTable}`;
    const response = await fetch("/api/work", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, file: "knowledge.md", content }),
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
    label: primaryLabel("knowledge"),
    disabled: !saved || !ready,
    onClick: onContinue,
  });

  return (
    <StepFrame
      kind="knowledge"
      title={step.title}
      lede="Write both answers in your own sentences from today's files. The finish page does not print those answers. The checker currently requires two numbered lines. A reviewer, when one exists, reads the sentences."
      actions={
        <Button type="button" variant={saved ? "quiet" : "primary"} disabled={!ready} onClick={save}>
          Save knowledge
        </Button>
      }
    >
      <div className="grid gap-4">
        {step.questions.map((question, index) => (
          <label key={question} className="grid gap-1">
            <span className="font-semibold">
              {index + 1}. {question}
            </span>
            <TextArea
              className="min-h-24"
              value={answers[index] ?? ""}
              onChange={(event) => {
                setAnswers((current) => current.map((answer, place) => (place === index ? event.target.value : answer)));
                setSaved(false);
                setError("");
              }}
            />
          </label>
        ))}
      </div>
      {step.zones ? (
        <Panel className="mt-4 grid gap-4 p-5">
          <Eyebrow>Zones</Eyebrow>
          {ZONES.map((zone) => (
            <label key={zone} className="grid gap-1">
              <span className="font-semibold">{zone}</span>
              <TextInput
                value={zones[zone] ?? ""}
                onChange={(event) => {
                  setZones((current) => ({ ...current, [zone]: event.target.value }));
                  setSaved(false);
                  setError("");
                }}
              />
            </label>
          ))}
        </Panel>
      ) : null}
      <WriteStatus error={error} saved={saved} />
    </StepFrame>
  );
}
