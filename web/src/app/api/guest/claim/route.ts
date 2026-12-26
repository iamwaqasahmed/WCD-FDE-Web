import { cookies } from "next/headers";
import { GUEST_COOKIE, isGuestId } from "@/lib/guest";
import { getRequestSession } from "@/lib/session";
import { claimGuestProgress } from "@/server/guest-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await getRequestSession(request);
  if (!session?.user) return Response.json({ error: "Sign in to keep a guest place." }, { status: 401 });
  const guestId = (await cookies()).get(GUEST_COOKIE)?.value;
  if (isGuestId(guestId)) await claimGuestProgress(session.user.id, guestId);
  const response = Response.json({ ok: true });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append("Set-Cookie", `${GUEST_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`);
  return response;
}
