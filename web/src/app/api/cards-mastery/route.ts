import { cardsMap } from "@/server/cards/home";
import { cardsUser } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  return Response.json(await cardsMap(gate.user.id));
}
