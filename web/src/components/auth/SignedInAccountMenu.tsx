"use client";

import { useRouter } from "next/navigation";
import { useCallback, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { resetProgressCache } from "@/player/progress-store";
import { AccountMenuTrigger } from "./AccountMenuTrigger";
import { useMenuDismiss } from "./use-menu-dismiss";

export function SignedInAccountMenu({ name }: { name: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  useMenuDismiss(open, rootRef, close);

  async function signOut() {
    await authClient.signOut();
    resetProgressCache();
    router.push("/");
    router.refresh();
  }

  return (
    <div ref={rootRef} className="relative">
      <AccountMenuTrigger label={name} open={open} panelId={panelId} onToggle={() => setOpen((value) => !value)} />
      {open ? (
        <div
          id={panelId}
          role="menu"
          aria-label="Account"
          className="absolute top-[calc(100%+0.5rem)] right-0 z-30 w-64 rounded-2xl border border-line bg-paper-raised p-3 shadow-quiet"
        >
          <p className="px-1 text-sm font-semibold text-ink">{name}</p>
          <p className="mt-1 px-1 text-sm leading-relaxed text-ink-soft">Your course place is kept with this account.</p>
          <Button type="button" variant="quiet" role="menuitem" className="mt-3 w-full" onClick={signOut}>
            Sign out
          </Button>
        </div>
      ) : null}
    </div>
  );
}
