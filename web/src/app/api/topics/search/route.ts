import { instructorOn } from "@/server/instructor";
import { searchTopics } from "@/server/topic-search";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ hits: searchTopics(query, await instructorOn()) });
}
