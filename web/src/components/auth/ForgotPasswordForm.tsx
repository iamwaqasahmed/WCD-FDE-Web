"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { authClient } from "@/lib/auth-client";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });
    setBusy(false);
    if (result.error) {
      setError(result.error.message ?? "Could not start a password reset.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p className="text-sm leading-relaxed text-ink-soft">
        If that email has an account, a reset link is on its way. Check the inbox, then return to{" "}
        <Link href="/sign-in" className="font-semibold text-pine">
          sign in
        </Link>
        .
      </p>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Email
        <TextInput type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      {error ? <p className="text-sm font-semibold text-clay">{error}</p> : null}
      <Button type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}
