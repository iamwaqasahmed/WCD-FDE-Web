import { reviewPlay } from "@/server/cards/play";
import { cardsUser, readBody } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const body = await readBody(request);
  const result = await reviewPlay(gate.user.id, { ...body, rating: body.rating ?? 3 });
  if ("error" in result) return Response.json(result, { status: 400 });
  return Response.json(result);
}
