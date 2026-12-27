import { RehearsalFrame } from "@/components/simulation/RehearsalFrame";
import { ButtonLink } from "@/components/ui/Button";
import { LockMark } from "@/components/ui/marks";
import { coursePath } from "@/content/routes";

export function HoldingPage({
  eyebrow,
  title,
  body,
  tone = "soft",
}: {
  eyebrow?: string;
  title: string;
  body: string;
  tone?: "soft" | "clay" | "gate";
}) {
  const gate = tone === "gate";
  return (
    <RehearsalFrame place="day">
      <div className="flex min-h-[calc(100dvh-var(--chrome))] items-center justify-center px-6 py-10 lg:px-12">
        <div className="rise max-w-lg rounded-2xl border border-line bg-paper-raised p-8 shadow-quiet">
          {gate ? (
            <span className="flex size-11 items-center justify-center rounded-xl bg-lock-wash text-lock">
              <LockMark className="size-5" />
            </span>
          ) : null}
          {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{eyebrow}</p> : null}
          <h1 className="serif mt-2 text-3xl leading-tight text-ink sm:text-4xl">{title}</h1>
          <p className={`mt-4 leading-relaxed ${tone === "clay" ? "text-clay" : "text-ink-soft"}`}>{body}</p>
          <ButtonLink href={coursePath} className="mt-8">
            Back to the simulation
          </ButtonLink>
        </div>
      </div>
    </RehearsalFrame>
  );
}
