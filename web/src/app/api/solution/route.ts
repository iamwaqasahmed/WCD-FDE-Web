import { requireApiUser } from "@/lib/session";
import { readSolution, solutionList } from "@/server/course";
import { instructorOn } from "@/server/instructor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const lessonId = url.searchParams.get("lessonId") ?? "";
  const file = url.searchParams.get("file");
  const instructor = await instructorOn();
  const result = file
    ? await readSolution(gate.user.id, lessonId, file, instructor)
    : await solutionList(gate.user.id, lessonId, instructor);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
