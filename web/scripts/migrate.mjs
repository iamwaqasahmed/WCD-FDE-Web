import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv(file, override = false) {
  const abs = path.join(root, file);
  if (!fs.existsSync(abs)) return;
  for (const line of fs.readFileSync(abs, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const cut = trimmed.indexOf("=");
    if (cut < 1) continue;
    const key = trimmed.slice(0, cut);
    let value = trimmed.slice(cut + 1);
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (override || !process.env[key]) process.env[key] = value;
  }
}

loadEnv(".env");
loadEnv(".env.local");
if (process.env.VERCEL !== "1" && process.env.NODE_ENV !== "production") {
  loadEnv(".env.development.local", true);
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const local = /localhost|127\.0\.0\.1|@db:/.test(url);
const pool = new pg.Pool({
  connectionString: url,
  ssl: local ? undefined : { rejectUnauthorized: false },
});

const sql = `
CREATE TABLE IF NOT EXISTS "user" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
  "image" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "session" (
  "id" TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "account" (
  "id" TEXT PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMPTZ,
  "refreshTokenExpiresAt" TIMESTAMPTZ,
  "scope" TEXT,
  "password" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "verification" (
  "id" TEXT PRIMARY KEY,
  "identifier" TEXT NOT NULL,
  "value" TEXT NOT NULL,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "createdAt" TIMESTAMPTZ DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "rateLimit" (
  "id" TEXT PRIMARY KEY,
  "key" TEXT NOT NULL UNIQUE,
  "count" INTEGER NOT NULL,
  "lastRequest" BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS course_state (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_lesson_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS course_lesson_progress (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  current_step_id TEXT,
  completed_step_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course_pass (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  passed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course_work_file (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  path TEXT NOT NULL,
  content TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id, path)
);

CREATE TABLE IF NOT EXISTS learner_entitlement (
  user_id TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  product TEXT NOT NULL,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, product)
);

CREATE TABLE IF NOT EXISTS book_progress (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_slug TEXT,
  completed_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  mode TEXT NOT NULL DEFAULT 'core',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS last_heading TEXT;
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS choices JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'paper';
ALTER TABLE book_progress ADD COLUMN IF NOT EXISTS type_size TEXT NOT NULL DEFAULT 'm';

CREATE TABLE IF NOT EXISTS library_progress (
  user_id TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  last_slug TEXT,
  studied_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  path_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS session_user_id_idx ON "session" ("userId");
CREATE INDEX IF NOT EXISTS account_user_id_idx ON "account" ("userId");
CREATE INDEX IF NOT EXISTS verification_identifier_idx ON "verification" ("identifier");
CREATE INDEX IF NOT EXISTS course_lesson_progress_user_idx ON course_lesson_progress (user_id);
CREATE INDEX IF NOT EXISTS course_work_file_user_lesson_idx ON course_work_file (user_id, lesson_id);
`;

try {
  await pool.query(sql);
  console.log("Database schema is ready.");
} finally {
  await pool.end();
}
