import { query } from "@/lib/db";

export type StoryTheme = "paper" | "sepia" | "night";
export type StoryTypeSize = "s" | "m" | "l";

export type BookProgress = {
  lastSlug: string | null;
  lastHeading: string | null;
  completed: string[];
  choices: Record<string, string>;
  theme: StoryTheme;
  typeSize: StoryTypeSize;
};

const empty: BookProgress = {
  lastSlug: null,
  lastHeading: null,
  completed: [],
  choices: {},
  theme: "paper",
  typeSize: "m",
};

export async function readBookProgress(userId: string): Promise<BookProgress> {
  const row = await query<{
    last_slug: string | null;
    last_heading: string | null;
    completed_slugs: string[] | string;
    choices: Record<string, string> | string | null;
    theme: string | null;
    type_size: string | null;
  }>(
    "SELECT last_slug, last_heading, completed_slugs, choices, theme, type_size FROM book_progress WHERE user_id = $1",
    [userId],
  );
  const current = row.rows[0];
  if (!current) return empty;
  return {
    lastSlug: current.last_slug,
    lastHeading: current.last_heading,
    completed: asList(current.completed_slugs),
    choices: asChoices(current.choices),
    theme: asTheme(current.theme),
    typeSize: asTypeSize(current.type_size),
  };
}

export async function touchBook(
  userId: string,
  patch: {
    slug?: string;
    heading?: string | null;
    complete?: boolean;
    choiceId?: string;
    option?: string;
    theme?: StoryTheme;
    typeSize?: StoryTypeSize;
  },
): Promise<BookProgress> {
  const current = await readBookProgress(userId);
  const completed = new Set(current.completed);
  if (patch.complete && patch.slug) completed.add(patch.slug);
  const choices = { ...current.choices };
  if (patch.choiceId && patch.option) choices[patch.choiceId] = patch.option;
  const next: BookProgress = {
    lastSlug: patch.slug ?? current.lastSlug,
    lastHeading: patch.heading === undefined ? current.lastHeading : patch.heading,
    completed: [...completed],
    choices,
    theme: patch.theme ?? current.theme,
    typeSize: patch.typeSize ?? current.typeSize,
  };
  await query(
    `INSERT INTO book_progress (user_id, last_slug, last_heading, completed_slugs, choices, theme, type_size, mode, updated_at)
     VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6, $7, 'full', NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       last_slug = EXCLUDED.last_slug,
       last_heading = EXCLUDED.last_heading,
       completed_slugs = EXCLUDED.completed_slugs,
       choices = EXCLUDED.choices,
       theme = EXCLUDED.theme,
       type_size = EXCLUDED.type_size,
       updated_at = NOW()`,
    [
      userId,
      next.lastSlug,
      next.lastHeading,
      JSON.stringify(next.completed),
      JSON.stringify(next.choices),
      next.theme,
      next.typeSize,
    ],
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

function asChoices(value: Record<string, string> | string | null | undefined): Record<string, string> {
  if (!value) return {};
  if (typeof value !== "string") {
    return Object.fromEntries(
      Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
    );
  }
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(
        (entry): entry is [string, string] => typeof entry[1] === "string",
      ),
    );
  } catch {
    return {};
  }
}

function asTheme(value: string | null): StoryTheme {
  return value === "sepia" || value === "night" ? value : "paper";
}

function asTypeSize(value: string | null): StoryTypeSize {
  return value === "s" || value === "l" ? value : "m";
}
