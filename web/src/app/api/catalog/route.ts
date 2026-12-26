import { getRequestLearner } from "@/lib/learner";
import { catalog } from "@/server/course";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const learner = await getRequestLearner(request);
  return Response.json(await catalog(learner?.id ?? null));
}
