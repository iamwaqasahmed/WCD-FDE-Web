import { query } from "@/lib/db";

export type BookProgress = {
  lastSlug: string | null;
  completed: string[];
  mode: "core" | "full";
};

export async function readBookProgress(userId: string): Promise<BookProgress> {
  const row = await query<{ last_slug: string | null; completed_slugs: string[] | string; mode: string }>(
    "SELECT last_slug, completed_slugs, mode FROM book_progress WHERE user_id = $1",
    [userId],
  );
  const current = row.rows[0];
  return {
    lastSlug: current?.last_slug ?? null,
    completed: asList(current?.completed_slugs),
    mode: current?.mode === "full" ? "full" : "core",
  };
}

export async function touchBook(
  userId: string,
  slug: string,
  mode: "core" | "full",
  complete = false,
): Promise<BookProgress> {
  const current = await readBookProgress(userId);
  const completed = new Set(current.completed);
  if (complete) completed.add(slug);
  await query(
    `INSERT INTO book_progress (user_id, last_slug, completed_slugs, mode, updated_at)
     VALUES ($1, $2, $3::jsonb, $4, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       last_slug = EXCLUDED.last_slug,
       completed_slugs = EXCLUDED.completed_slugs,
       mode = EXCLUDED.mode,
       updated_at = NOW()`,
    [userId, slug, JSON.stringify([...completed]), mode],
  );
  return readBookProgress(userId);
}

function asList(value: string[] | string | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string");
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}
