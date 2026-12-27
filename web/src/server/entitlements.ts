export type EntitlementSet = Set<"topics" | "story" | "rehearsal">;

export async function readEntitlements(_userId: string | null): Promise<EntitlementSet> {
  return new Set(["topics", "story", "rehearsal"]);
}

export function canOpenLibrary(_owned: EntitlementSet, _slug: string): boolean {
  return true;
}

export function canOpenBook(_owned: EntitlementSet, _slug: string): boolean {
  return true;
}

export function canOpenSimulation(_owned: EntitlementSet): boolean {
  return true;
}
