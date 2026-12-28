"use client";

import { useState } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { RuntimeNotice } from "@/components/simulation/RuntimeNotice";
import { ButtonLink } from "@/components/ui/Button";
import { startChoices, type StartChoiceId } from "@/content/start-here";

export function StartHere() {
  const [choice, setChoice] = useState<StartChoiceId | null>(null);
  const selected = startChoices.find((item) => item.id === choice) ?? null;

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Start here</p>
        <h1 className="serif mt-2 text-4xl text-ink">Where should you begin?</h1>
        <p className="mt-3 text-lg text-ink-soft">
          The course is the rehearsal. This page recommends a first step. Later rehearsal days stay closed until the
          previous day's checks pass.
        </p>
        <div className="mt-5">
          <RuntimeNotice />
        </div>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {startChoices.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setChoice(item.id)}
              className={`focus-ring flex min-h-14 w-full items-center px-1 py-4 text-left ${
                choice === item.id ? "bg-pine-mist" : "hover:bg-paper-2"
              }`}
            >
              <span className="font-semibold text-ink">{item.label}</span>
            </button>
          ))}
        </div>
        {selected ? (
          <div className="mt-8">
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
