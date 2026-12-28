"use client";

import { useEffect, useState } from "react";
import type { InterviewStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { SavedMark } from "@/components/ui/SavedMark";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";
import { InterviewConversation } from "./interview/InterviewConversation";
import { InterviewNotes } from "./interview/InterviewNotes";
import { notesFile, parseNotes, renderNotes, type NoteRow } from "./interview/notes";

export function InterviewStepView({
  lessonId,
  step,
  checksAvailable,
  onContinue,
}: {
  lessonId: string;
  step: InterviewStep;
  checksAvailable: boolean;
  onContinue: () => void;
}) {
  const [persona, setPersona] = useState(step.personas[0]?.id ?? "");
  const [question, setQuestion] = useState("");
  const [transcript, setTranscript] = useState("");
  const [remaining, setRemaining] = useState(12);
  const [rows, setRows] = useState<NoteRow[]>([
    { who: persona, words: "", kind: "claim" },
    { who: persona, words: "", kind: "fact" },
  ]);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const card = step.personas.find((item) => item.id === persona) ?? step.personas[0];

  useEffect(() => {
    setRows((current) => current.map((row) => ({ ...row, who: persona })));
    setTranscript("");
    setSaved(false);
    fetch(`/api/work?lessonId=${lessonId}&file=${encodeURIComponent(notesFile(persona))}`)
      .then((response) => response.json())
      .then((body: { text?: string }) => {
        const parsed = parseNotes(body.text ?? "", persona);
        if (parsed.length) setRows(parsed);
      })
      .catch(() => undefined);
  }, [lessonId, persona]);

  async function ask() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, persona, question }),
    });
    const body = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(body.error ?? "The question was not asked.");
      return;
    }
    setTranscript(body.output ?? "");
    setRemaining(body.remaining ?? 0);
    setQuestion("");
  }

  async function saveNotes() {
    const response = await fetch("/api/work", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, file: notesFile(persona), content: renderNotes(rows) }),
    });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not save the notes.");
      setSaved(false);
      return;
    }
    setSaved(true);
    setError("");
  }

  function update(index: number, patch: Partial<NoteRow>) {
    setRows((current) => current.map((row, place) => (place === index ? { ...row, ...patch } : row)));
    setSaved(false);
    setError("");
  }

  usePrimaryAction({
    label: primaryLabel("interview"),
    disabled: checksAvailable ? !saved || !transcript : false,
    onClick: onContinue,
  });

  return (
    <StepFrame
      kind="interview"
      title={step.title}
      lede="They answer the question you ask. They do not volunteer the constraint that would change the design. Twelve questions is the budget. The reply is the answer only."
      actions={
        <>
          <Button type="button" variant={saved ? "quiet" : "primary"} onClick={saveNotes}>
            Save notes
          </Button>
          <SavedMark show={saved} />
        </>
      }
    >
      <div className="grid items-start gap-4 @min-[40rem]:grid-cols-2">
        <InterviewConversation
          personas={step.personas}
          persona={persona}
          card={card}
          question={question}
          transcript={transcript}
          remaining={remaining}
          busy={busy}
          onPersona={setPersona}
          onQuestion={setQuestion}
          onAsk={ask}
          askEnabled={checksAvailable}
        />
        <InterviewNotes
          rows={rows}
          onChange={update}
          onAdd={() => setRows((current) => [...current, { who: persona, words: "", kind: "fact" }])}
        />
      </div>
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
    </StepFrame>
  );
}
