"use client";

import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AccountMenuTrigger } from "./AccountMenuTrigger";
import { useMenuDismiss } from "./use-menu-dismiss";

export function GuestAccountMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  useMenuDismiss(open, rootRef, close);

  return (
    <div ref={rootRef} className="relative">
      <AccountMenuTrigger label="Guest" open={open} panelId={panelId} onToggle={() => setOpen((value) => !value)} />
      {open ? <GuestAccountPanel id={panelId} onContinue={close} /> : null}
    </div>
  );
}

function GuestAccountPanel({ id, onContinue }: { id: string; onContinue: () => void }) {
  return (
    <div
      id={id}
      role="menu"
      aria-label="Guest account"
      className="absolute top-[calc(100%+0.5rem)] right-0 z-30 w-72 rounded-2xl border border-line bg-paper-raised p-3 shadow-quiet"
    >
      <p className="px-1 text-sm font-semibold text-ink">Guest mode</p>
      <p className="mt-1 px-1 text-sm leading-relaxed text-ink-soft">
        Topics, Story, Simulated Rehearsal, and Cards are open. Your place stays in this browser. Create an account to keep
        it on another device.
      </p>
      <div className="mt-3 grid gap-2">
        <Button type="button" role="menuitem" className="w-full" onClick={onContinue}>
          Continue as guest
        </Button>
        <Link
          href="/sign-up"
          role="menuitem"
          className="focus-ring inline-flex min-h-9 w-full items-center justify-center rounded-full border border-line bg-paper-raised px-4 py-2 text-sm font-semibold text-ink hover:border-pine/40 hover:bg-paper-2"
        >
          Create account
        </Link>
      </div>
      <p className="mt-3 px-1 text-sm text-ink-soft">
        Already have an account?{" "}
        <Link href="/sign-in" role="menuitem" className="font-semibold text-pine">
          Sign in
        </Link>
      </p>
    </div>
  );
}
