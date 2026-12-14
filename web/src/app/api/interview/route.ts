import { askPersona } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    lessonId?: string;
    persona?: string;
    question?: string;
  } | null;
  if (!body?.lessonId || !body.persona || !body.question) {
    return Response.json({ error: "Missing question." }, { status: 400 });
  }
  const result = await askPersona(body.lessonId, body.persona, body.question);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
