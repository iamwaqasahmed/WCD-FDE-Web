import { requireApiUser } from "@/lib/session";
import { packetList, readAllowed } from "@/server/course";
import { instructorOn } from "@/server/instructor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const list = url.searchParams.get("list");
  if (list === "packet") {
    const lessonId = url.searchParams.get("lessonId") ?? "";
    const result = packetList(lessonId);
    if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
    return Response.json(result);
  }
  const rel = url.searchParams.get("path") ?? "";
  const result = readAllowed(rel, await instructorOn());
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
