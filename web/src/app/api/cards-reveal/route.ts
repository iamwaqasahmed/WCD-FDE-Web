import { revealPlay } from "@/server/cards/play";
import { cardsUser, readBody } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const body = await readBody(request);
  if (typeof body.sessionId !== "string" || typeof body.cardId !== "string") {
    return Response.json({ error: "Unknown card." }, { status: 400 });
  }
  const result = await revealPlay(gate.user.id, body.sessionId, body.cardId);
  if ("error" in result) return Response.json(result, { status: 400 });
  return Response.json(result);
}
