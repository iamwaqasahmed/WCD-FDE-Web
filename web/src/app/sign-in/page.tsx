import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { ContinueAsGuest } from "@/components/auth/ContinueAsGuest";
import { SignInForm } from "@/components/auth/SignInForm";

export default function SignInPage() {
  return (
    <AuthShell title="Sign in" body="Open the course with the account that holds your place.">
      <Suspense>
        <SignInForm />
      </Suspense>
      <ContinueAsGuest />
    </AuthShell>
  );
}
