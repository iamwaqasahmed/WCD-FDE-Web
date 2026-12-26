"use client";

import { authClient } from "@/lib/auth-client";
import { GuestAccountMenu } from "./GuestAccountMenu";
import { SignedInAccountMenu } from "./SignedInAccountMenu";

export function AccountMenu() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <span className="inline-flex h-9 w-[4.75rem] rounded-full bg-pine-mist/70" aria-hidden />;
  }

  if (!session) return <GuestAccountMenu />;
  return <SignedInAccountMenu name={session.user.name} />;
}
