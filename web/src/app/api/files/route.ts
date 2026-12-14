import { packetList, readAllowed } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const list = url.searchParams.get("list");
  if (list === "packet") {
    const lessonId = url.searchParams.get("lessonId") ?? "";
    const result = packetList(lessonId);
    if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
    return Response.json(result);
  }
  const rel = url.searchParams.get("path") ?? "";
  const result = readAllowed(rel);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
