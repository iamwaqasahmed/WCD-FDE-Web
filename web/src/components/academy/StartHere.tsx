"use client";

import { useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import { startChoices, type StartChoiceId } from "@/content/start-here";

export function StartHere() {
  const [choice, setChoice] = useState<StartChoiceId | null>(null);
  const selected = startChoices.find((item) => item.id === choice) ?? null;

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <main className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Start here</p>
        <h1 className="serif mt-2 text-4xl text-ink">Who are you, and what do you want?</h1>
        <p className="mt-3 text-lg text-ink-soft">
          This does not lock anything. It only recommends a first page.
        </p>
        <div className="mt-8 grid gap-3">
          {startChoices.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setChoice(item.id)}
              className={`focus-ring rounded-2xl border px-4 py-4 text-left ${
                choice === item.id ? "border-pine bg-pine-mist" : "border-line bg-paper-raised hover:border-pine/30"
              }`}
            >
              <span className="font-semibold text-ink">{item.label}</span>
            </button>
          ))}
        </div>
        {selected ? (
          <div className="mt-8 rounded-2xl border border-line bg-paper-raised px-5 py-5">
            <p className="text-ink">{selected.result}</p>
            <ButtonLink href={selected.href} className="mt-4">
              {selected.action}
            </ButtonLink>
          </div>
        ) : null}
      </main>
      <CourseFooter href="/" label="Academy home" />
    </div>
  );
}
