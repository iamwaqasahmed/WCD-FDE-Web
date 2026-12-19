import { requireApiUser } from "@/lib/session";
import { readWork, workList, writeWork } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const lessonId = url.searchParams.get("lessonId") ?? "";
  const file = url.searchParams.get("file");
  const result = file === null ? await workList(gate.user.id, lessonId) : await readWork(gate.user.id, lessonId, file);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}

export async function PUT(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const body = (await request.json().catch(() => null)) as {
    lessonId?: string;
    file?: string;
    content?: string;
  } | null;
  if (!body?.lessonId || !body.file || typeof body.content !== "string") {
    return Response.json({ error: "Missing file." }, { status: 400 });
  }
  const result = await writeWork(gate.user.id, body.lessonId, body.file, body.content);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
