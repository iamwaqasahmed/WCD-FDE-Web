"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { readInstructorCookie, writeInstructorCookie } from "@/lib/instructor";

export function InstructorToggle() {
  const router = useRouter();
  const [on, setOn] = useState(readInstructorCookie);

  useEffect(() => {
    setOn(readInstructorCookie());
  }, []);

  function toggle() {
    const next = !on;
    writeInstructorCookie(next);
    setOn(next);
    window.dispatchEvent(new Event("fde-instructor-change"));
    router.refresh();
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={on ? "Instructor mode on" : "Instructor mode off"}
      suppressHydrationWarning
      onClick={toggle}
      className={`focus-ring inline-flex min-h-9 items-center gap-2 rounded-full border px-2.5 text-sm font-semibold ${
        on ? "border-pine bg-pine text-on-pine" : "border-line bg-paper-raised text-ink-soft hover:border-pine/40 hover:text-ink"
      }`}
    >
      <span aria-hidden="true" className={`h-4 w-7 rounded-full p-0.5 ${on ? "bg-on-pine/25" : "bg-line"}`}>
        <span className={`block h-3 w-3 rounded-full bg-paper-raised transition-transform ${on ? "translate-x-3" : ""}`} />
      </span>
      <span className="hidden sm:inline">{on ? "Instructor on" : "Instructor"}</span>
      <span className="sm:hidden">Instructor</span>
    </button>
  );
}

export function useInstructorTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    function onInstructorChange() {
      setTick((value) => value + 1);
    }
    window.addEventListener("fde-instructor-change", onInstructorChange);
    return () => window.removeEventListener("fde-instructor-change", onInstructorChange);
  }, []);
  return tick;
}
