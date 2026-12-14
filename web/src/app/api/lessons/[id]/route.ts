import { lessonPayload } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  return context.params.then(({ id }) => {
    const payload = lessonPayload(id);
    if ("status" in payload) {
      return Response.json({ error: payload.error }, { status: payload.status });
    }
    return Response.json(payload);
  });
}
