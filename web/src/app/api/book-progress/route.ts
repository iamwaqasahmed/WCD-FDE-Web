import { requireApiUser } from "@/lib/session";
import { findMovement } from "@/content/story";
import { readBookProgress, touchBook, type StoryTheme, type StoryTypeSize } from "@/server/book-progress";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) {
    return Response.json({
      lastSlug: null,
      lastHeading: null,
      completed: [],
      choices: {},
      theme: "paper",
      typeSize: "m",
    });
  }
  return Response.json(await readBookProgress(gate.user.id));
}

export async function POST(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const body = (await request.json().catch(() => null)) as {
    slug?: string;
    heading?: string | null;
    complete?: boolean;
    choiceId?: string;
    option?: string;
    theme?: StoryTheme;
    typeSize?: StoryTypeSize;
  } | null;
  if (body?.slug && !findMovement(body.slug)) {
    return Response.json({ error: "Unknown story page." }, { status: 400 });
  }
  return Response.json(
    await touchBook(gate.user.id, {
      slug: body?.slug,
      heading: body?.heading,
      complete: Boolean(body?.complete),
      choiceId: body?.choiceId,
      option: body?.option,
      theme: body?.theme,
      typeSize: body?.typeSize,
    }),
  );
}
