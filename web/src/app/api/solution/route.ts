import { readSolution, solutionList } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const lessonId = url.searchParams.get("lessonId") ?? "";
  const file = url.searchParams.get("file");
  const result = file ? readSolution(lessonId, file) : solutionList(lessonId);
  if ("status" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json(result);
}
