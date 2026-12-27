import { storyMovements, storyPath, storyStartSlug } from "@/content/story";
import type { StoryMovement } from "@/content/story";
import type { ProductMenu, ProductMove } from "./nav-types";

export function storyMenu({
  active,
  previous,
  next,
}: {
  active?: string;
  previous?: StoryMovement | null;
  next?: StoryMovement | null;
}): ProductMenu {
  return {
    label: "Story sittings",
    items: [],
    caption: storyCaption(active),
    back: storyBack(active, previous),
    forward: storyForward(active, next),
  };
}

function storyCaption(active?: string): string {
  if (!active) return "Opening";
  const index = storySittingIndex(active);
  const movement = storyMovements[index];
  if (!movement) return "Story";
  return `Sitting ${String(index + 1).padStart(2, "0")} of 12 · ${movement.title}`;
}

function storyBack(active: string | undefined, previous?: StoryMovement | null): ProductMove {
  if (!active) return { label: "Back", disabled: true };
  if (previous) return { href: storyPath(previous.slug), label: `Back to ${previous.title}` };
  return { href: "/story", label: "Back to the opening" };
}

function storyForward(active: string | undefined, next?: StoryMovement | null): ProductMove {
  if (!active) return { href: storyPath(storyStartSlug), label: "Forward to the first sitting" };
  if (next) return { href: storyPath(next.slug), label: `Forward to ${next.title}` };
  return { href: "/story", label: "Back to the opening" };
}

export function storySittingIndex(slug: string): number {
  return storyMovements.findIndex((item) => item.slug === slug);
}
