import { cookies } from "next/headers";
import { GUEST_COOKIE, isGuestId, readGuestId } from "./guest";
import { getRequestSession, getSession } from "./session";
import { ensureGuestUser } from "@/server/guest-store";

export type Learner = {
  id: string;
  name: string;
  guest: boolean;
};

export async function getLearner(): Promise<Learner | null> {
  const session = await getSession();
  if (session?.user) return { id: session.user.id, name: session.user.name, guest: false };
  const guestId = (await cookies()).get(GUEST_COOKIE)?.value;
  if (!isGuestId(guestId)) return null;
  await ensureGuestUser(guestId);
  return { id: guestId, name: "Guest", guest: true };
}

export async function getRequestLearner(request: Request): Promise<Learner | null> {
  const session = await getRequestSession(request);
  if (session?.user) return { id: session.user.id, name: session.user.name, guest: false };
  const guestId = readGuestId(request.headers.get("cookie"));
  if (!guestId) return null;
  await ensureGuestUser(guestId);
  return { id: guestId, name: "Guest", guest: true };
}
