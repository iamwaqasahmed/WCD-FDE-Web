"use client";

import { localRehearsalPath } from "@/content/local-path";
import { simulationRuntime } from "@/content/products";
import { useRuntime } from "@/lib/use-runtime";

export function RuntimeNotice({ compact = false }: { compact?: boolean }) {
  const runtime = useRuntime();
  if (!runtime) {
    return (
      <p className="text-sm text-ink-soft">Checking whether this machine can run interviews and checks.</p>
    );
  }
  if (runtime.checksAvailable) {
    return (
      <p className="text-sm text-ink-soft">
        {simulationRuntime.localReady}
        {runtime.pythonVersion ? ` Found ${runtime.pythonVersion}.` : ""}
      </p>
    );
  }
  return (
    <div className={compact ? "" : "border-y border-line bg-gold-soft px-3 py-4"}>
      <p className="font-semibold text-ink">
        {runtime.hosted ? "This hosted site cannot finish the rehearsal" : "This machine cannot run the checks yet"}
      </p>
      <p className="mt-1 text-sm text-ink-soft">
        {runtime.hosted
          ? simulationRuntime.hostedBlocked
          : "Python 3.12 or newer was not found. Interviews and checks stay closed until it is installed."}
      </p>
      <p className="mt-2 text-sm text-ink-soft">{localRehearsalPath}</p>
    </div>
  );
}
