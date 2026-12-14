import { readWork, workList, writeWork } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const lessonId = url.searchParams.get("lessonId") ?? "";
  const file = url.searchParams.get("file");
  const result = file === null ? workList(lessonId) : readWork(lessonId, file);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}

export async function PUT(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    lessonId?: string;
    file?: string;
    content?: string;
  } | null;
  if (!body?.lessonId || !body.file || typeof body.content !== "string") {
    return Response.json({ error: "Missing file." }, { status: 400 });
  }
  const result = writeWork(body.lessonId, body.file, body.content);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
