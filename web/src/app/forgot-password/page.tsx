import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset your password" body="We will send a reset link if this email has an account.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
