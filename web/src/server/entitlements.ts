import { query } from "@/lib/db";
import type { ProductId } from "@/content/products";
import { isBookSample, isLibrarySample } from "@/content/samples";

export type EntitlementSet = Set<ProductId>;

export function paymentsLive(): boolean {
  return process.env.FDE_PAYMENTS_LIVE === "1";
}

export function grantAllAccess(): boolean {
  if (process.env.FDE_GRANT_ALL === "1") return true;
  if (process.env.FDE_GRANT_ALL === "0") return false;
  return !paymentsLive();
}

export async function readEntitlements(userId: string | null): Promise<EntitlementSet> {
  if (grantAllAccess()) return new Set(["library", "book", "simulation", "complete"]);
  if (!userId) return new Set();
  const rows = await query<{ product: ProductId }>(
    "SELECT product FROM learner_entitlement WHERE user_id = $1",
    [userId],
  );
  const owned = new Set(rows.rows.map((row) => row.product));
  if (owned.has("complete")) {
    owned.add("library");
    owned.add("book");
    owned.add("simulation");
  }
  return owned;
}

export function canOpenLibrary(owned: EntitlementSet, slug: string): boolean {
  return owned.has("library") || isLibrarySample(slug);
}

export function canOpenBook(owned: EntitlementSet, slug: string): boolean {
  return owned.has("book") || isBookSample(slug);
}

export function canOpenSimulation(owned: EntitlementSet): boolean {
  return owned.has("simulation");
}
