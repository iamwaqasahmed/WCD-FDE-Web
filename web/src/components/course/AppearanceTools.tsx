"use client";

import { useEffect, useState } from "react";
import {
  clampTypeStep,
  readTheme,
  readTypeStep,
  writeTheme,
  writeTypeStep,
  type SiteTheme,
  type TypeStep,
} from "@/lib/appearance";

export function AppearanceTools() {
  const [theme, setTheme] = useState<SiteTheme>("paper");
  const [step, setStep] = useState<TypeStep>(1);

  useEffect(() => {
    setTheme(readTheme());
    setStep(readTypeStep());
  }, []);

  function toggleTheme() {
    const next = readTheme() === "night" ? "paper" : "night";
    writeTheme(next);
    setTheme(next);
  }

  function changeSize(delta: number) {
    const value = clampTypeStep(readTypeStep() + delta);
    writeTypeStep(value);
    setStep(value);
  }

  const night = theme === "night";

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        className="focus-ring inline-flex min-h-11 items-center rounded-full border border-line bg-paper-raised px-2 text-sm font-semibold text-ink sm:px-2.5"
        aria-pressed={night}
        aria-label={night ? "Turn dark mode off" : "Turn dark mode on"}
        onClick={toggleTheme}
      >
        {night ? "Light" : "Dark"}
      </button>
      <div className="flex items-center" role="group" aria-label="Content size">
        <button
          type="button"
          className="focus-ring min-h-11 rounded-full px-1.5 text-sm font-semibold text-ink disabled:opacity-40 sm:px-2"
          disabled={step === 0}
          aria-label="Smaller content"
          onClick={() => changeSize(-1)}
        >
          A<span className="text-xs">−</span>
        </button>
        <button
          type="button"
          className="focus-ring min-h-11 rounded-full px-1.5 text-base font-semibold text-ink disabled:opacity-40 sm:px-2"
          disabled={step === 3}
          aria-label="Larger content"
          onClick={() => changeSize(1)}
        >
          A<span className="text-xs">+</span>
        </button>
      </div>
    </div>
  );
}
