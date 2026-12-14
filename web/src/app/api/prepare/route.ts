import { prepareLesson } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { lessonId?: string; index?: number } | null;
  if (!body?.lessonId || typeof body.index !== "number") {
    return Response.json({ error: "Missing lesson." }, { status: 400 });
  }
  const result = await prepareLesson(body.lessonId, body.index);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
