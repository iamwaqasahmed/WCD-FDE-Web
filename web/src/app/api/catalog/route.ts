import { getRequestSession } from "@/lib/session";
import { catalog } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getRequestSession(request);
  return Response.json(await catalog(session?.user.id ?? null));
}
