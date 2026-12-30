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
    const result = await packetList(gate.user.id, lessonId);
    if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
    return Response.json(result);
  }
  const raw = url.searchParams.get("path") ?? "";
  let rel = raw;
  try {
    rel = decodeURIComponent(raw);
  } catch {
    rel = raw;
  }
  const result = await readAllowed(gate.user.id, rel, await instructorOn());
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
