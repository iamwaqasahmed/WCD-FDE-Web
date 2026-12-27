"use client";

import type { StoryChoice as Choice } from "@/server/story";

export function StoryChoice({
  choice,
  selected,
  onChoose,
}: {
  choice: Choice;
  selected?: string;
  onChoose: (option: string) => void;
}) {
  return (
    <fieldset className="story-choice">
      <legend>{choice.prompt}</legend>
      <div className="mt-3 grid gap-2">
        {choice.options.map((option) => {
          const active = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className={`focus-ring rounded-xl border px-4 py-3 text-left ${
                active ? "border-pine bg-pine-mist" : "border-line bg-paper-raised hover:border-pine/40"
              }`}
              aria-pressed={active}
              onClick={() => onChoose(option.id)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
