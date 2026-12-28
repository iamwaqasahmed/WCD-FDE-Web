import { clusterIds, type ClusterId } from "@/content/cards/types";
import { query } from "@/lib/db";

export type QuestRow = {
  slot: number;
  questId: string;
  title: string;
  target: number;
  progress: number;
  completed: boolean;
  clusterId: string | null;
};

const titles: Record<string, string> = {
  retrieve_due: "Retrieve 8 due cards",
  weak_cluster: "Work the weakest cluster",
  still_learning: "Clear 4 still-learning cards",
  field_call: "Make 3 field calls",
  hunt: "Spot 2 weak artifacts",
  new_cards: "Meet 3 new cards",
};

export async function ensureQuests(userId: string, localDate: string, weakest: ClusterId | null): Promise<QuestRow[]> {
  const existing = await readQuests(userId, localDate);
  if (existing.length === 3) return existing;
  const picks = ["retrieve_due", weakest ? "weak_cluster" : "still_learning", "field_call"];
  for (const [slot, questId] of picks.entries()) {
    await query(
      `INSERT INTO card_quest_day (user_id, local_date, slot, quest_id, title, target, cluster_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT DO NOTHING`,
      [userId, localDate, slot, questId, titles[questId], questId === "retrieve_due" ? 8 : questId === "field_call" ? 3 : 4, questId === "weak_cluster" ? weakest : null],
    );
  }
  return readQuests(userId, localDate);
}

export async function readQuests(userId: string, localDate: string): Promise<QuestRow[]> {
  const result = await query<{
    slot: number;
    quest_id: string;
    title: string;
    target: number;
    progress: number;
    completed: boolean;
    cluster_id: string | null;
  }>("SELECT slot, quest_id, title, target, progress, completed, cluster_id FROM card_quest_day WHERE user_id = $1 AND local_date = $2 ORDER BY slot", [
    userId,
    localDate,
  ]);
  return result.rows.map((row) => ({
    slot: row.slot,
    questId: row.quest_id,
    title: row.title,
    target: row.target,
    progress: row.progress,
    completed: row.completed,
    clusterId: row.cluster_id,
  }));
}

export async function bumpQuest(userId: string, localDate: string, questId: string, amount = 1) {
  await query(
    `UPDATE card_quest_day
     SET progress = LEAST(target, progress + $4),
         completed = (progress + $4) >= target,
         completed_at = CASE WHEN (progress + $4) >= target THEN COALESCE(completed_at, NOW()) ELSE completed_at END,
         updated_at = NOW()
     WHERE user_id = $1 AND local_date = $2 AND quest_id = $3`,
    [userId, localDate, questId, amount],
  );
}

export function weakestCluster(clusters: { scopeId: string; meanRetrievability: number | null; standing: string }[]): ClusterId | null {
  const ranked = clusters
    .filter((item) => item.standing !== "unseen" && item.meanRetrievability != null)
    .sort((a, b) => (a.meanRetrievability ?? 1) - (b.meanRetrievability ?? 1));
  const id = ranked[0]?.scopeId;
  return id && clusterIds.includes(id as ClusterId) ? (id as ClusterId) : null;
}
