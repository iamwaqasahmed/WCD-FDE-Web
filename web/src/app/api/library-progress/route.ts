import { requireApiUser } from "@/lib/session";
import { findTopic } from "@/content/topics";
import { readLibraryProgress, touchLibrary } from "@/server/library-progress";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return Response.json({ lastSlug: null, studied: [], pathId: null });
  return Response.json(await readLibraryProgress(gate.user.id));
}

export async function POST(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const body = (await request.json().catch(() => null)) as {
    slug?: string;
    studied?: boolean;
    pathId?: string | null;
  } | null;
  if (!body?.slug || !findTopic(body.slug)) {
    return Response.json({ error: "Unknown topic." }, { status: 400 });
  }
  return Response.json(await touchLibrary(gate.user.id, body.slug, Boolean(body.studied), body.pathId));
}
