"use client";

import type { StoryTheme, StoryTypeSize } from "@/server/book-progress";

const themes: { value: StoryTheme; label: string }[] = [
  { value: "paper", label: "Light" },
  { value: "sepia", label: "Warm" },
  { value: "night", label: "Dark" },
];

const sizes: { value: StoryTypeSize; label: string; name: string }[] = [
  { value: "s", label: "A−", name: "Smaller text" },
  { value: "m", label: "A", name: "Default text size" },
  { value: "l", label: "A+", name: "Larger text" },
];

export function StoryReadingTools({
  theme,
  typeSize,
  onTheme,
  onTypeSize,
}: {
  theme: StoryTheme;
  typeSize: StoryTypeSize;
  onTheme: (value: StoryTheme) => void;
  onTypeSize: (value: StoryTypeSize) => void;
}) {
  return (
    <div className="story-reading-tools mt-5 flex flex-wrap items-end gap-x-6 gap-y-3">
      <fieldset className="min-w-0">
        <legend className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Background</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {themes.map((item) => (
            <Choice
              key={item.value}
              pressed={theme === item.value}
              onClick={() => onTheme(item.value)}
            >
              {item.label}
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className="min-w-0">
        <legend className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Text size</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {sizes.map((item) => (
            <Choice
              key={item.value}
              pressed={typeSize === item.value}
              onClick={() => onTypeSize(item.value)}
              ariaLabel={item.name}
            >
              {item.label}
            </Choice>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function Choice({
  pressed,
  onClick,
  ariaLabel,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  ariaLabel?: string;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      className={`focus-ring min-h-11 rounded-full border px-3 py-1 text-sm font-semibold ${
        pressed ? "border-pine bg-pine-mist text-pine" : "border-line bg-paper-raised text-ink"
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
