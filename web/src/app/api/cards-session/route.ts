import { currentPlay, startPlay } from "@/server/cards/play";
import { cardsUser, readBody } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const payload = await currentPlay(gate.user.id, url.searchParams.get("id") ?? undefined);
  return Response.json(payload ?? { session: null, current: null });
}

export async function POST(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const body = await readBody(request);
  const payload = await startPlay(gate.user.id, body);
  if ("error" in payload && payload.error) return Response.json(payload, { status: 400 });
  return Response.json(payload);
}
