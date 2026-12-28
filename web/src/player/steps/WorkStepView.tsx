"use client";

import { useEffect, useState } from "react";
import type { WorkStep } from "@/content/types";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";
import { useOpenFile } from "../open-file";
import { SolutionLock } from "./SolutionLock";
import { PacketList } from "./work/PacketList";
import { packetPath } from "./work/packet-path";
import { WorkEditor } from "./work/WorkEditor";
import { WorkFiles } from "./work/WorkFiles";

export function WorkStepView({
  lessonId,
  step,
  passed,
  checksAvailable,
  onContinue,
}: {
  lessonId: string;
  step: WorkStep;
  passed: boolean;
  checksAvailable: boolean;
  onContinue: () => void;
}) {
  const openFile = useOpenFile();
  const [files, setFiles] = useState<string[]>([]);
  const [packet, setPacket] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [text, setText] = useState("");
  const [log, setLog] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [fresh, setFresh] = useState("");

  async function refresh() {
    const [workResponse, packetResponse] = await Promise.all([
      fetch(`/api/work?lessonId=${lessonId}`),
      fetch(`/api/files?list=packet&lessonId=${lessonId}`),
    ]);
    const workBody = await workResponse.json();
    const packetBody = await packetResponse.json();
    setFiles(workBody.files ?? []);
    setPacket(packetBody.files ?? []);
  }

  useEffect(() => {
    refresh().catch(() => setError("Could not list the work folder."));
  }, [lessonId]);

  async function openWork(file: string) {
    setSelected(file);
    setSaved(true);
    const response = await fetch(`/api/work?lessonId=${lessonId}&file=${encodeURIComponent(file)}`);
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not open that file.");
      return;
    }
    setText(body.text ?? "");
    setError("");
  }

  async function save() {
    if (!selected) return;
    const response = await fetch("/api/work", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, file: selected, content: text }),
    });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not save.");
      return;
    }
    setSaved(true);
    setError("");
    await refresh();
  }

  async function prepare(index: number) {
    if (!checksAvailable) {
      setError("Prepare runs only where Python 3.12 can grade the rehearsal.");
      return;
    }
    setError("");
    const response = await fetch("/api/prepare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, index }),
    });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not prepare the folder.");
      return;
    }
    setLog(body.output ?? "");
    await refresh();
  }

  async function createFile() {
    const name = fresh.trim();
    if (!name) return;
    const response = await fetch("/api/work", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, file: name, content: "" }),
    });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Could not create that file.");
      return;
    }
    setFresh("");
    await refresh();
    await openWork(name);
  }

  usePrimaryAction({
    label: primaryLabel("work"),
    disabled: !saved && files.length === 0,
    onClick: onContinue,
  });

  return (
    <StepFrame
      kind="work"
      title={step.title}
      lede="Prepare the folder, then edit the files this day grades. Packet files open beside the editor for reading. Saving writes into this day's work folder."
    >
      <div className="mb-4">
        <SolutionLock passed={passed} />
      </div>
      <div className="grid items-start gap-4 @min-[48rem]:grid-cols-[15rem_minmax(0,1fr)_13rem]">
        <WorkFiles
          files={files}
          selected={selected}
          unsaved={Boolean(selected) && !saved}
          fresh={fresh}
          prepare={step.prepare}
          log={log}
          onFresh={setFresh}
          onCreate={createFile}
          onOpen={openWork}
          onPrepare={prepare}
          prepareEnabled={checksAvailable}
        />
        <WorkEditor
          file={selected}
          text={text}
          saved={saved}
          onChange={(value) => {
            setText(value);
            setSaved(false);
          }}
          onSave={save}
        />
        <PacketList files={packet.slice(0, 40)} onOpen={(file) => openFile(packetPath(lessonId, file))} />
      </div>
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
    </StepFrame>
  );
}
