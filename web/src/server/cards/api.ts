import { requireApiUser } from "@/lib/session";

export const cardsRuntime = "nodejs" as const;
export const cardsDynamic = "force-dynamic" as const;

export async function cardsUser(request: Request) {
  return requireApiUser(request);
}

export async function readBody(request: Request) {
  return ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
}
