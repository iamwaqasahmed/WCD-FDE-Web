"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { resetProgressCache } from "@/player/progress-store";

export function AccountMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <span className="hidden h-9 w-16 sm:block" aria-hidden />;

  if (!session) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/sign-in" className="focus-ring hidden min-h-9 items-center rounded-full px-3 text-sm font-semibold text-ink-soft hover:bg-pine-mist hover:text-pine sm:inline-flex">
          Sign in
        </Link>
        <Link href="/sign-up" className="focus-ring inline-flex min-h-9 items-center rounded-full bg-pine px-3 text-sm font-semibold text-on-pine hover:bg-pine-deep">
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <p className="hidden max-w-36 truncate text-sm font-semibold text-ink md:block">{session.user.name}</p>
      <Button
        type="button"
        variant="quiet"
        onClick={async () => {
          await authClient.signOut();
          resetProgressCache();
          router.push("/");
          router.refresh();
        }}
      >
        Sign out
      </Button>
    </div>
  );
}
