import { requireApiUser } from "@/lib/session";
import { findLecture } from "@/content/lectures";
import { readBookProgress, touchBook } from "@/server/book-progress";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return Response.json({ lastSlug: null, completed: [], mode: "core" });
  return Response.json(await readBookProgress(gate.user.id));
}

export async function POST(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const body = (await request.json().catch(() => null)) as {
    slug?: string;
    mode?: "core" | "full";
    complete?: boolean;
  } | null;
  if (!body?.slug || !findLecture(body.slug)) {
    return Response.json({ error: "Unknown chapter." }, { status: 400 });
  }
  const mode = body.mode === "full" ? "full" : "core";
  return Response.json(await touchBook(gate.user.id, body.slug, mode, Boolean(body.complete)));
}
