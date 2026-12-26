"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { authClient } from "@/lib/auth-client";
import { resetProgressCache } from "@/player/progress-store";

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await authClient.signUp.email({ name, email, password, callbackURL: "/course" });
    setBusy(false);
    if (result.error) {
      setError(result.error.message ?? "Could not create the account.");
      return;
    }
    await fetch("/api/guest/claim", { method: "POST" }).catch(() => undefined);
    resetProgressCache();
    router.push("/course");
    router.refresh();
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Name
        <TextInput autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Email
        <TextInput type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Password
        <TextInput
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      <p className="text-sm text-ink-soft">Use at least 12 characters. Your place in the course is kept with this account.</p>
      {error ? <p className="text-sm font-semibold text-clay">{error}</p> : null}
      <Button type="submit" disabled={busy}>
        {busy ? "Creating account…" : "Create account"}
      </Button>
      <p className="text-sm text-ink-soft">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-pine">
          Sign in
        </Link>
      </p>
    </form>
  );
}
