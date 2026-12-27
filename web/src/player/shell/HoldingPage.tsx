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
      <div className="flex min-h-[calc(100dvh-var(--chrome))] items-center justify-center px-5 py-10">
        <div className="max-w-lg">
          {gate ? (
            <span className="flex size-11 items-center justify-center rounded-lg bg-lock-wash text-lock">
              <LockMark className="size-5" />
            </span>
          ) : null}
          {eyebrow ? <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-gold uppercase">{eyebrow}</p> : null}
          <h1 className="serif mt-2 text-3xl leading-tight text-ink sm:text-4xl">{title}</h1>
          <p className={`mt-4 leading-relaxed ${tone === "clay" ? "text-clay" : "text-ink-soft"}`}>{body}</p>
          <p className="mt-3 text-sm text-ink-soft">
            Topics and Story stay open. You can also read How it works while this day is closed.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <ButtonLink href={coursePath}>Back to the rehearsal</ButtonLink>
            <ButtonLink href="/simulation/explain" variant="quiet">
              How it works
            </ButtonLink>
          </div>
        </div>
      </div>
    </RehearsalFrame>
  );
}
