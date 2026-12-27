import { query } from "@/lib/db";

export type LibraryProgress = {
  lastSlug: string | null;
  studied: string[];
  pathId: string | null;
};

export async function readLibraryProgress(userId: string): Promise<LibraryProgress> {
  const row = await query<{ last_slug: string | null; studied_slugs: string[] | string; path_id: string | null }>(
    "SELECT last_slug, studied_slugs, path_id FROM library_progress WHERE user_id = $1",
    [userId],
  );
  const current = row.rows[0];
  return {
    lastSlug: current?.last_slug ?? null,
    studied: asList(current?.studied_slugs),
    pathId: current?.path_id ?? null,
  };
}

export async function touchLibrary(
  userId: string,
  slug: string,
  studied = false,
  pathId?: string | null,
): Promise<LibraryProgress> {
  const current = await readLibraryProgress(userId);
  const nextStudied = new Set(current.studied);
  if (studied) nextStudied.add(slug);
  await query(
    `INSERT INTO library_progress (user_id, last_slug, studied_slugs, path_id, updated_at)
     VALUES ($1, $2, $3::jsonb, $4, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       last_slug = EXCLUDED.last_slug,
       studied_slugs = EXCLUDED.studied_slugs,
       path_id = COALESCE(EXCLUDED.path_id, library_progress.path_id),
       updated_at = NOW()`,
    [userId, slug, JSON.stringify([...nextStudied]), pathId ?? current.pathId],
  );
  return readLibraryProgress(userId);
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
