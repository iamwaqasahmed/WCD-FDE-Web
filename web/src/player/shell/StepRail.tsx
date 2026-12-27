import type { Step } from "@/content/types";
import { CheckMark, LockMark } from "@/components/ui/marks";
import { kindLabel } from "./step-meta";

export function StepRail({
  steps,
  activeId,
  done,
  canOpen,
  onChoose,
  compact = false,
  heading = true,
}: {
  steps: Step[];
  activeId: string | null;
  done: string[];
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
  compact?: boolean;
  heading?: boolean;
}) {
  return (
    <div>
      {compact || !heading ? null : (
        <p className="mb-3 px-2 text-[0.68rem] font-bold tracking-[0.16em] text-pine uppercase">Lessons</p>
      )}
      <ol className="space-y-0.5">
        {steps.map((step, index) => {
          const open = canOpen(step, index);
          const active = step.id === activeId;
          const finished = done.includes(step.id);
          const name = `${index + 1}. ${step.title}, ${kindLabel(step.kind)}`;
          return (
            <li key={step.id}>
              <button
                type="button"
                disabled={!open}
                aria-current={active ? "step" : undefined}
                aria-label={compact ? name : undefined}
                title={compact ? step.title : undefined}
                onClick={() => onChoose(step)}
                className={`${active ? "focus-ring-light" : "focus-ring"} flex min-h-11 w-full items-start gap-2 rounded-lg text-left transition-colors duration-200 ease-out disabled:cursor-not-allowed ${
                  compact ? "justify-center px-0 py-1" : "px-2 py-2"
                } ${itemFace(active, open)}`}
              >
                <StepIndex index={index} active={active} finished={finished} open={open} />
                {compact ? null : (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-5 font-semibold">{step.title}</span>
                      <span className={`mt-0.5 block text-xs ${active ? "text-on-pine-soft" : open ? "text-ink-soft" : "text-lock"}`}>
                        {kindLabel(step.kind)}
                      </span>
                    </span>
                    <StepMark active={active} finished={finished} open={open} />
                  </>
                )}
                {finished ? <span className="sr-only">Completed</span> : null}
                {!open ? <span className="sr-only">Locked</span> : null}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function itemFace(active: boolean, open: boolean): string {
  if (active) return "bg-pine-fill text-on-pine shadow-sm";
  if (open) return "text-ink hover:bg-paper-raised/80";
  return "text-lock";
}

function StepIndex({
  index,
  active,
  finished,
  open,
}: {
  index: number;
  active: boolean;
  finished: boolean;
  open: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  const face = active
    ? "bg-gold-bright text-on-gold"
    : finished
      ? "bg-pine-fill text-on-pine"
      : open
        ? "bg-paper-raised text-pine ring-1 ring-pine/20"
        : "bg-lock-wash text-lock";
  return (
    <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md text-[0.65rem] font-bold tabular-nums ${face}`}>
      {number}
    </span>
  );
}

function StepMark({ active, finished, open }: { active: boolean; finished: boolean; open: boolean }) {
  if (finished) return <CheckMark className={`mt-1 size-3.5 shrink-0 ${active ? "text-gold-bright" : "text-pine"}`} />;
  if (!open) return <LockMark className="mt-1 size-3.5 shrink-0 text-lock" />;
  return null;
}
