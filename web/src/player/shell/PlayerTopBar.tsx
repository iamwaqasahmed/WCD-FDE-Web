"use client";

import { Button } from "@/components/ui/Button";
import type { useTypeSize } from "./use-type-size";

export function PlayerTools({ typeSize }: { typeSize: ReturnType<typeof useTypeSize> }) {
  return (
    <div className="hidden items-center sm:flex" role="group" aria-label="Reading size">
      <button
        type="button"
        className="focus-ring min-h-9 rounded-full px-2 text-sm text-ink disabled:opacity-40"
        disabled={typeSize.step === 0}
        onClick={typeSize.smaller}
      >
        A<span className="text-xs">−</span>
        <span className="sr-only">Smaller reading text</span>
      </button>
      <button
        type="button"
        className="focus-ring min-h-9 rounded-full px-2 text-base text-ink disabled:opacity-40"
        disabled={typeSize.step === 2}
        onClick={typeSize.larger}
      >
        A<span className="text-xs">+</span>
        <span className="sr-only">Larger reading text</span>
      </button>
    </div>
  );
}

export function PlayerTopBar({
  typeSize,
}: {
  typeSize: ReturnType<typeof useTypeSize>;
}) {
  return <PlayerTools typeSize={typeSize} />;
}

export function OutlineButton({ onClick }: { onClick: () => void }) {
  return (
    <Button type="button" variant="quiet" className="lg:hidden" onClick={onClick}>
      Outline
    </Button>
  );
}
