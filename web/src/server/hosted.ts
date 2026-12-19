export function hostedReadOnly(): { error: string; status: number } | null {
  if (!process.env.VERCEL) return null;
  return {
    error:
      "This copy is for reading the course. Checks, interviews, and saved work run on the installed site, where Python 3.12 is available.",
    status: 403,
  };
}
