"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { StartSitting } from "./StartSitting";

export function FirstRun({ onSkip }: { onSkip: () => void }) {
  const [background, setBackground] = useState<string | null>(null);
  return (
    <section className="rounded-[1.35rem] border border-[#f2c56a55] bg-[#fffdf8] p-5 text-[#13211c] shadow-lg">
      <h2 className="serif text-2xl">A short placement</h2>
      <p className="mt-2 text-sm text-[#3e5249]">This only recommends a first sitting. Nothing is locked.</p>
      <div className="mt-4 grid gap-2">
        {[
          ["ready", "I already use Python, SQL, and Git."],
          ["floor", "I need the floor first."],
          ["unsure", "I am not sure."],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setBackground(id)}
            className={`focus-ring min-h-11 rounded-xl border px-4 py-3 text-left ${background === id ? "border-pine bg-pine-mist" : "border-line"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <StartSitting label="Place me" body={{ mode: "mission", queueKind: "diagnostic" }} />
        <Button
          type="button"
          variant="quiet"
          onClick={async () => {
            await fetch("/api/cards-progress", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ diagnosticDone: true }),
            });
            onSkip();
          }}
        >
          Skip placement
        </Button>
      </div>
    </section>
  );
}
