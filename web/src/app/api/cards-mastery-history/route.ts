import { cardsHistory } from "@/server/cards/home";
import { cardsUser } from "@/server/cards/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const gate = await cardsUser(request);
  if (!gate.user) return gate.response;
  const url = new URL(request.url);
  const scopeKind = url.searchParams.get("scopeKind") ?? "overall";
  const scopeId = url.searchParams.get("scopeId") ?? "overall";
  return Response.json(await cardsHistory(gate.user.id, scopeKind, scopeId));
}
