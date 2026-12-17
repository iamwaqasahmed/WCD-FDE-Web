import Link from "next/link";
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
    <main className="player-shell flex h-dvh flex-col overflow-hidden bg-paper">
      <header className="player-chrome shrink-0">
        <div className="flex h-[var(--course-bar)] items-center px-4 lg:px-5">
          <Link href={coursePath} className="focus-ring-light serif rounded-lg text-lg leading-none text-on-pine">
            Al-Waha
          </Link>
        </div>
      </header>
      <div className="player-stage grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="course-menu hidden px-5 py-8 lg:block">
          {gate ? (
            <span className="flex size-11 items-center justify-center rounded-xl bg-lock-wash text-lock">
              <LockMark className="size-5" />
            </span>
          ) : null}
          <p className={`text-sm font-semibold text-pine ${gate ? "mt-4" : ""}`}>{gate ? "Day locked" : "Course"}</p>
          {gate ? <p className="mt-2 text-sm leading-relaxed text-lock">Opens when the previous day&apos;s checks pass.</p> : null}
        </aside>
        <div className="flex min-h-0 items-center justify-center overflow-y-auto px-6 py-10 lg:px-12">
          <div className="rise max-w-lg rounded-2xl border border-line bg-paper-raised p-8 shadow-quiet">
            {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{eyebrow}</p> : null}
            <h1 className="serif mt-2 text-3xl leading-tight text-ink sm:text-4xl">{title}</h1>
            <p className={`mt-4 leading-relaxed ${tone === "clay" ? "text-clay" : "text-ink-soft"}`}>{body}</p>
            <ButtonLink href={coursePath} className="mt-8">
              Back to the course
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}