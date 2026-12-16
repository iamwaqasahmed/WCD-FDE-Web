"use client";

import { useState } from "react";
import type { CheckStep } from "@/content/types";
import { usePrimaryAction } from "../shell/PlayerActions";
import { primaryLabel } from "../shell/step-meta";
import { StepFrame } from "../shell/StepFrame";
import { CheckResult } from "./check/CheckResult";
import { PassBand } from "./check/PassBand";
import { checkCommand, type CheckResultRow } from "./check/result";

export function CheckStepView({
  lessonId,
  day,
  step,
  nextId,
  onPassed,
  onOpenWork,
}: {
  lessonId: string;
  day: number;
  step: CheckStep;
  nextId: string | null;
  onPassed: () => void;
  onOpenWork?: () => void;
}) {
  const [results, setResults] = useState<CheckResultRow[]>([]);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const missed = results.some((result) => result.code !== 0);

  async function run() {
    setBusy(true);
    setError("");
    setOk(false);
    const response = await fetch("/api/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId }),
    });
    const body = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(body.error ?? "The checks did not run.");
      return;
    }
    setResults(body.results ?? []);
    setOk(Boolean(body.ok));
    if (body.ok) onPassed();
  }

  usePrimaryAction(
    busy
      ? { label: "Running…", disabled: true, onClick: run }
      : ok && nextId
        ? { label: "Next day", href: `/lessons/${nextId}` }
        : ok
          ? { label: primaryLabel("check"), note: "This rehearsal ends here" }
          : { label: primaryLabel("check"), onClick: run },
  );

  return (
    <StepFrame
      kind="check"
      title={step.title}
      lede="These are the checks named in the finish chapter. A miss names the problem and withholds the gold value."
    >
      {results.length === 0 ? (
        <ul className="grid gap-2">
          {step.checks.map((check) => (
            <li
              key={`${check.which}-${check.release ?? ""}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-paper-raised px-3 py-2"
            >
              <span className="size-2 shrink-0 rounded-full bg-line" />
              <span className="mono text-sm">{checkCommand(check)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid gap-3">
          {results.map((result) => (
            <CheckResult key={`${result.which}-${result.release}`} result={result} />
          ))}
        </ul>
      )}
      {missed && onOpenWork ? (
        <button type="button" className="focus-ring mt-4 text-sm font-semibold text-pine" onClick={onOpenWork}>
          Back to the work files
        </button>
      ) : null}
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      {ok ? <PassBand day={day} nextId={nextId} /> : null}
    </StepFrame>
  );
}
