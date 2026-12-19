import { requireApiUser } from "@/lib/session";
import { lessonPayload } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const { id } = await context.params;
  const payload = await lessonPayload(id, gate.user.id);
  if ("status" in payload) {
    return Response.json({ error: payload.error }, { status: payload.status });
  }
  return Response.json(payload);
}
