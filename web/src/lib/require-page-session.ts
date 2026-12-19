import { redirect } from "next/navigation";
import { getSession } from "./session";

export async function requirePageSession(nextPath: string) {
  const session = await getSession();
  if (!session) redirect(`/sign-in?next=${encodeURIComponent(nextPath)}`);
  return session;
}
