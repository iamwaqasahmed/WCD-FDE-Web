"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { authClient } from "@/lib/auth-client";
import { safeNextPath } from "@/lib/safe-next";
import { resetProgressCache } from "@/player/progress-store";

export function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNextPath(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await authClient.signIn.email({ email, password, callbackURL: next });
    setBusy(false);
    if (result.error) {
      setError(result.error.message ?? "Could not sign in.");
      return;
    }
    await fetch("/api/guest/claim", { method: "POST" }).catch(() => undefined);
    resetProgressCache();
    router.push(next);
    router.refresh();
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Email
        <TextInput type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Password
        <TextInput
          type="password"
          autoComplete="current-password"
          required
          minLength={12}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      {error ? <p className="text-sm font-semibold text-clay">{error}</p> : null}
      <Button type="submit" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </Button>
      <p className="text-sm text-ink-soft">
        <Link href="/forgot-password" className="font-semibold text-pine">
          Forgot password
        </Link>
        {" · "}
        <Link href="/sign-up" className="font-semibold text-pine">
          Create an account
        </Link>
      </p>
    </form>
  );
}
