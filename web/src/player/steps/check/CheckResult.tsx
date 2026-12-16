import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { checkCommand, firstOutputLine, type CheckResultRow } from "./result";

export function CheckResult({ result }: { result: CheckResultRow }) {
  const command = checkCommand(result);
  if (result.code === 0) return <PassedRow command={command} />;
  return <MissBand result={result} command={command} />;
}

function PassedRow({ command }: { command: string }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-pine/30 bg-pine-mist px-3 py-2">
      <span className="mono min-w-0 truncate text-sm text-ink">{command}</span>
      <span className="shrink-0 text-sm font-semibold text-pine">Passed</span>
    </li>
  );
}

function MissBand({ result, command }: { result: CheckResultRow; command: string }) {
  const output = result.output || `No output, exit ${result.code}.`;
  return (
    <li className="rounded-2xl border border-clay bg-clay-soft p-4 text-ink">
      <p className="font-semibold">
        <span className="mono">{command}</span> missed
      </p>
      <p className="mt-2 leading-relaxed">{firstOutputLine(result.output, result.code)}</p>
      <details className="mt-3" open>
        <summary className="cursor-pointer text-sm font-semibold">Full output</summary>
        <div className="mt-2">
          <TerminalBlock text={output} tone="desk" />
        </div>
      </details>
    </li>
  );
}
