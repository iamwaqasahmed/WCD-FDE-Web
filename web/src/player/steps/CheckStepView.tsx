"use client";

import { useState } from "react";
import type { CheckStep } from "@/content/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { StepFrame } from "../shell/StepFrame";

type Result = { which: string; release: string; code: number; output: string };

function checkLabel(check: { which: string; release?: string }) {
  return `alwaha.check ${check.which}${check.release ? ` --release ${check.release}` : ""}`;
}

export function CheckStepView({
  lessonId,
  step,
  nextId,
  onPassed,
}: {
  lessonId: string;
  step: CheckStep;
  nextId: string | null;
  onPassed: () => void;
}) {
  const [results, setResults] = useState<Result[]>([]);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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

  return (
    <StepFrame
      kind="check"
      title={step.title}
      lede="These are the checks named in the finish chapter. A miss names the problem and withholds the gold value."
    >
      {results.length === 0 ? (
        <ul className="grid gap-2">
          {step.checks.map((check) => (
            <li key={`${check.which}-${check.release ?? ""}`} className="flex items-center gap-3 rounded-xl border border-line bg-paper-raised px-3 py-2">
              <span className="size-2 shrink-0 rounded-full bg-line" />
              <span className="mono text-sm">{checkLabel(check)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid gap-3">
          {results.map((result) => (
            <CheckCard key={`${result.which}-${result.release}`} result={result} />
          ))}
        </ul>
      )}
      {error ? (
        <p className="mt-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      <Button className="mt-5" type="button" disabled={busy} onClick={run}>
        {busy ? <span className="size-2 animate-pulse rounded-full bg-[#f7f3ea]" aria-hidden /> : null}
        {busy ? "Running…" : "Run checks"}
      </Button>
      {ok ? <PassNote nextId={nextId} /> : null}
    </StepFrame>
  );
}

function CheckCard({ result }: { result: Result }) {
  const passed = result.code === 0;
  return (
    <li className={`rounded-2xl border bg-paper-raised p-4 ${passed ? "border-pine/30" : "border-clay/40"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="mono text-sm">{checkLabel(result)}</p>
        <StatusPill tone={passed ? "pine" : "clay"}>{passed ? "Passed" : "Miss"}</StatusPill>
      </div>
      <details className="mt-3" open={!passed}>
        <summary className="cursor-pointer text-sm font-semibold text-ink-soft">Output</summary>
        <div className="mt-2">
          <TerminalBlock text={result.output || `(no output, exit ${result.code})`} />
        </div>
      </details>
    </li>
  );
}

function PassNote({ nextId }: { nextId: string | null }) {
  return (
    <div className="rise mt-6 rounded-2xl border border-pine/25 bg-pine-mist px-5 py-5">
      <p className="serif text-3xl text-pine">Passed</p>
      <p className="mt-2 text-ink-soft">The next day is open, and the solution can be compared.</p>
      {nextId ? (
        <ButtonLink className="mt-4" href={`/lessons/${nextId}`}>
          Next day
        </ButtonLink>
      ) : (
        <p className="mt-3 text-ink-soft">This rehearsal ends here.</p>
      )}
    </div>
  );
}
