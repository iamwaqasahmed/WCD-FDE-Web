"use client";

import { useState, type ReactNode } from "react";

export function StoryDisclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="story-disclosure">
      <button type="button" className="story-disclosure-toggle focus-ring" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Close" : "Open"} {label}
      </button>
      {open ? <div className="story-disclosure-body">{children}</div> : null}
    </div>
  );
}
