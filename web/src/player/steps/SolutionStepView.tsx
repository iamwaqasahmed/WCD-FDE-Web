"use client";

import { useEffect, useState } from "react";
import { MarkdownView } from "../MarkdownView";
import { FileButton } from "../shell/FileButton";
import { StepFrame } from "../shell/StepFrame";

export function SolutionStepView({ lessonId, title }: { lessonId: string; title: string }) {
  const [files, setFiles] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/solution?lessonId=${lessonId}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "The solution stays closed.");
        setFiles(body.files ?? []);
      })
      .catch((reason: Error) => setError(reason.message));
  }, [lessonId]);

  async function open(file: string) {
    setSelected(file);
    const response = await fetch(`/api/solution?lessonId=${lessonId}&file=${encodeURIComponent(file)}`);
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "That file stays closed.");
      return;
    }
    setText(body.text ?? "");
    setError("");
  }

  const match = /^w(\d\d)-d(\d\d)$/.exec(lessonId);
  const from = match ? `Week ${match[1]}/Day ${match[2]}/Solution_Copy/${selected}` : selected;

  return (
    <StepFrame
      kind="solution"
      title={title}
      lede="The checks have passed. Read the solution chapters. Do not start from its work folder."
    >
      {error ? (
        <p className="text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="rounded-2xl border border-line bg-paper-raised p-3 shadow-quiet">
          <p className="px-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Chapters</p>
          <ul className="mt-2 max-h-[28rem] overflow-y-auto">
            {files.map((file) => (
              <li key={file}>
                <FileButton label={file} selected={file === selected} onClick={() => open(file)} />
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          {text ? <MarkdownView text={text} from={from} /> : <p className="text-ink-soft">Choose a chapter to compare.</p>}
        </div>
      </div>
    </StepFrame>
  );
}
