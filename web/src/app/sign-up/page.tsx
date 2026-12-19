import { AuthShell } from "@/components/auth/AuthShell";
import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <AuthShell title="Create an account" body="Each account keeps its own history, so you can leave a day and continue later.">
      <SignUpForm />
    </AuthShell>
  );
}
