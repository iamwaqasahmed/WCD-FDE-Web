export function hostedReadOnly(): { error: string; status: number } | null {
  if (!process.env.VERCEL) return null;
  return {
    error:
      "Checks, interviews, prepare, and steering run where Python 3.12 is installed. Your place in the course and your saved work stay with this account.",
    status: 403,
  };
}
